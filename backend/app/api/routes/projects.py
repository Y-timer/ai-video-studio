from uuid import UUID

from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy import delete, select
from sqlalchemy.ext.asyncio import AsyncSession

from app.database import get_db
from app.models.project import Project
from app.models.scene import Scene
from app.schemas.project import ProjectCreate, ProjectRead
from app.schemas.script import SceneRead, ScriptDraft

from app.agents.graphs.script_graph import script_graph

from fastapi import Request

router = APIRouter(prefix="/api/projects", tags=["projects"])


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


@router.post("/{project_id}/script/generate", response_model=list[SceneRead])
async def generate_project_script(
    project_id: UUID, request: Request ,db: AsyncSession = Depends(get_db)
):
    project = await db.get(Project, project_id)
    if project is None:
        raise HTTPException(status_code=404, detail="项目不存在")

    try:
        # 调用 LangGraph 编译好的图：传入一个初始 state（就填输入字段）。
        # `ainvoke` 是异步执行（和 LangChain Runnable 的 ainvoke 用法很像）。
        # 它返回的 state 是“走完整个图之后的最终 state”，所以除了输入字段，
        # 还会多出 script_writer 节点写回的 `script` 字段（dict 形式）。
        state = await request.app.state.script_graph.ainvoke({
            "topic": project.topic,
            "style": project.style,
            "duration": project.duration,
            # 每次把新的生成的审核状态重置
            "review_ok": False,
            "review_feedback": "",
            "retry_count": 0,
            "error": ""
        },
        config={"configurable":{"thread_id":str(project_id)}}
        )

        if state.get("error"):
            raise HTTPException(status_code=502, detail=state["error"])
        # 节点返回的是 ScriptDraft.model_dump() 的 dict，这里转回 Pydantic 对象，
        # 后面的 `script.scenes` 等代码就可以照常使用属性访问了。
        script = ScriptDraft.model_validate(state["script"])
    except HTTPException:
        # 上面 state.error 里已经是明确的 502 文案，原样抛出即可。
        raise
    except Exception as exc:
        # 模型调用失败或返回的 JSON 不合法时，给前端一个明确的 502。
        raise HTTPException(status_code=502, detail=f"AI 剧本生成失败：{exc}") from exc

    total = sum(scene.duration for scene in script.scenes)
    if abs(total - project.duration) > 5:
        raise HTTPException(
            status_code=502,
            detail=f"生成时长合计 {total} 秒，与目标 {project.duration} 秒不符",
        )

    # 重新生成时先删除该项目旧的场景，避免重复累积。
    await db.execute(delete(Scene).where(Scene.project_id == project_id))
    for item in script.scenes:
        db.add(
            Scene(
                project_id=project_id,
                scene_index=item.scene_index,
                narration=item.narration,
                visual_description=item.visual_description,
                duration=item.duration,
                status="draft",
            )
        )
    await db.commit()

    result = await db.scalars(
        select(Scene).where(Scene.project_id == project_id).order_by(Scene.scene_index)
    )
    return result.all()


@router.get("/{project_id}/scenes", response_model=list[SceneRead])
async def list_project_scenes(project_id: UUID, db: AsyncSession = Depends(get_db)):
    result = await db.scalars(
        select(Scene).where(Scene.project_id == project_id).order_by(Scene.scene_index)
    )
    return result.all()
