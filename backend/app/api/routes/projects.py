from uuid import UUID, uuid4

from fastapi import APIRouter, Depends, HTTPException, Request, status
from sqlalchemy import delete, select
from sqlalchemy.ext.asyncio import AsyncSession

from app.database import get_db
from app.models.project import Project
from app.models.scene import Scene
from app.models.workflow_run import WorkflowRun
from app.schemas.project import ProjectCreate, ProjectRead
from app.schemas.script import SceneRead, ScriptDraft, ScriptReviewRequest
from app.schemas.workflow import WorkflowRunRead
from langgraph.types import Command

router = APIRouter(prefix="/api/projects", tags=["projects"])


async def _save_scenes_from_state(state: dict, project: Project, db: AsyncSession):
    """把工作流最终 state 里的 script 校验后，写入 scenes 表并返回结果。"""
    if state.get("error"):
        raise HTTPException(status_code=502, detail=state["error"])

    script = ScriptDraft.model_validate(state["script"])
    total = sum(scene.duration for scene in script.scenes)
    if abs(total - project.duration) > 5:
        raise HTTPException(
            status_code=502,
            detail=f"生成时长合计 {total} 秒，与目标 {project.duration} 秒不符",
        )

    # 重新生成时先删除该项目旧的场景，避免重复累积。
    await db.execute(delete(Scene).where(Scene.project_id == project.id))
    for item in script.scenes:
        db.add(
            Scene(
                project_id=project.id,
                scene_index=item.scene_index,
                narration=item.narration,
                visual_description=item.visual_description,
                duration=item.duration,
                status="draft",
            )
        )
    await db.commit()

    result = await db.scalars(
        select(Scene).where(Scene.project_id == project.id).order_by(Scene.scene_index)
    )
    return result.all()


@router.get("", response_model=list[ProjectRead])
async def list_projects(db: AsyncSession = Depends(get_db)):
    result = await db.scalars(select(Project).order_by(Project.created_at.desc()))
    return result.all()


@router.post("", response_model=ProjectRead, status_code=status.HTTP_201_CREATED)
async def create_project(payload: ProjectCreate, db: AsyncSession = Depends(get_db)):
    project = Project(
        title=payload.title,
        topic=payload.topic,
        style=payload.style,
        duration=payload.duration,
        status="draft",
    )
    db.add(project)
    await db.commit()
    await db.refresh(project)
    return project


@router.get("/{project_id}", response_model=ProjectRead)
async def get_project(project_id: UUID, db: AsyncSession = Depends(get_db)):
    project = await db.get(Project, project_id)
    if project is None:
        raise HTTPException(status_code=404, detail="项目不存在")
    return project


@router.delete("/{project_id}", status_code=status.HTTP_204_NO_CONTENT)
async def delete_project(project_id: UUID, db: AsyncSession = Depends(get_db)):
    project = await db.get(Project, project_id)
    if project is None:
        raise HTTPException(status_code=404, detail="项目不存在")
    await db.delete(project)
    await db.commit()
    return None


@router.post("/{project_id}/script/generate")
async def generate_project_script(
    project_id: UUID, request: Request, db: AsyncSession = Depends(get_db)
):
    project = await db.get(Project, project_id)
    if project is None:
        raise HTTPException(status_code=404, detail="项目不存在")

    run = WorkflowRun(
        project_id=project_id,
        thread_id=str(uuid4()),
        status="running",
        current_step="planner",
    )
    db.add(run)
    await db.commit()
    await db.refresh(run)

    try:
        state = await request.app.state.script_graph.ainvoke(
            {
                "topic": project.topic,
                "style": project.style,
                "duration": project.duration,
                # 每次新的生成把审核状态重置
                "review_ok": False,
                "review_feedback": "",
                "retry_count": 0,
                "error": "",
            },
            config={"configurable": {"thread_id": run.thread_id}},
        )

        # 图在 human_review 节点被 interrupt 暂停：把 payload 返回给前端
        if state.get("__interrupt__"):
            run.status = "pending_review"
            run.current_step = "human_review"
            await db.commit()
            return {
                "status": "pending_review",
                "run_id": str(run.id),
                "thread_id": run.thread_id,
                "interrupt": state["__interrupt__"][0].value,
            }

        scenes = await _save_scenes_from_state(state, project, db)
        run.status = "completed"
        run.current_step = "completed"
        await db.commit()
        return scenes
    except HTTPException as exc:
        run.status = "failed"
        run.error_message = str(exc.detail)
        await db.commit()
        raise
    except Exception as exc:
        run.status = "failed"
        run.error_message = str(exc)
        await db.commit()
        raise HTTPException(status_code=502, detail=f"AI 剧本生成失败：{exc}") from exc


@router.post("/{project_id}/script/review")
async def review_project_script(
    project_id: UUID,
    request: Request,
    payload: ScriptReviewRequest,
    db: AsyncSession = Depends(get_db),
):
    project = await db.get(Project, project_id)
    if project is None:
        raise HTTPException(status_code=404, detail="项目不存在")

    run = await db.scalar(
        select(WorkflowRun)
        .where(WorkflowRun.project_id == project_id, WorkflowRun.status == "pending_review")
        .order_by(WorkflowRun.created_at.desc())
        .limit(1)
    )
    if run is None:
        raise HTTPException(404, detail="没有待审核的工作流")

    try:
        state = await request.app.state.script_graph.ainvoke(
            Command(resume=payload.model_dump()),
            config={"configurable": {"thread_id": run.thread_id}},
        )

        # 驳回后图回到 planner 重跑，再次停在 human_review：还要返回待审核
        if state.get("__interrupt__"):
            run.status = "pending_review"
            run.current_step = "human_review"
            await db.commit()
            return {
                "status": "pending_review",
                "run_id": str(run.id),
                "thread_id": run.thread_id,
                "interrupt": state["__interrupt__"][0].value,
            }

        scenes = await _save_scenes_from_state(state, project, db)
        run.status = "completed"
        run.current_step = "completed"
        await db.commit()
        return scenes
    except HTTPException as exc:
        run.status = "failed"
        run.error_message = str(exc.detail)
        await db.commit()
        raise
    except Exception as exc:
        run.status = "failed"
        run.error_message = str(exc)
        await db.commit()
        raise HTTPException(status_code=502, detail=f"人工审核恢复失败：{exc}") from exc


@router.get("/{project_id}/scenes", response_model=list[SceneRead])
async def list_project_scenes(project_id: UUID, db: AsyncSession = Depends(get_db)):
    result = await db.scalars(
        select(Scene).where(Scene.project_id == project_id).order_by(Scene.scene_index)
    )
    return result.all()


@router.get("/{project_id}/workflow-runs", response_model=list[WorkflowRunRead])
async def list_project_workflow_runs(project_id: UUID, db: AsyncSession = Depends(get_db)):
    res = await db.scalars(
        select(WorkflowRun)
        .where(WorkflowRun.project_id == project_id)
        .order_by(WorkflowRun.created_at.desc())
    )
    return res.all()


@router.get("/{project_id}/workflow-runs/{run_id}", response_model=WorkflowRunRead)
async def get_workflow_run(project_id: UUID, run_id: UUID, db: AsyncSession = Depends(get_db)):
    run = await db.get(WorkflowRun, run_id)
    if run is None or run.project_id != project_id:
        raise HTTPException(404, detail="工作流记录不存在")
    return run
