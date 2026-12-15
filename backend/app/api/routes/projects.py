from uuid import UUID

from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy import delete, select
from sqlalchemy.ext.asyncio import AsyncSession

from app.database import get_db
from app.models.project import Project
from app.models.scene import Scene
from app.schemas.project import ProjectCreate, ProjectRead
from app.schemas.script import SceneRead
from app.services.deepseek_script import generate_script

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
    project_id: UUID, db: AsyncSession = Depends(get_db)
):
    project = await db.get(Project, project_id)
    if project is None:
        raise HTTPException(status_code=404, detail="项目不存在")

    try:
        script = await generate_script(project.topic, project.style, project.duration)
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
