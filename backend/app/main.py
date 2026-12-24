import asyncio
import sys

# Windows 默认 ProactorEventLoop 不支持 psycopg 异步模式，必须切到 Selector 事件循环。
if sys.platform == "win32":
    asyncio.set_event_loop_policy(asyncio.WindowsSelectorEventLoopPolicy())

from contextlib import asynccontextmanager

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.api.routes.projects import router as projects_router
from app.database import Base, engine
from app.models.scene import Scene
from app.models.project import Project
from app.models.workflow_run import WorkflowRun

from langgraph.checkpoint.postgres.aio import AsyncPostgresSaver
from app.agents.graphs.script_graph import build_script_graph
from app.core.config import settings



@asynccontextmanager
async def lifespan(app: FastAPI):
    # 应用启动时创建表。第一版先用 create_all，表结构稳定后再切 Alembic。
    async with engine.begin() as conn:
        await conn.run_sync(Base.metadata.create_all)

    # 打开checkpointer连接池
    async with AsyncPostgresSaver.from_conn_string(settings.checkpoint_database_url) as checkpointer:
        await checkpointer.setup()
        app.state.script_graph = build_script_graph(checkpointer)
        yield
    await engine.dispose()


app = FastAPI(
    title="AIVideo Studio API",
    version="0.1.0",
    description="AIVideo Studio API for video generation and processing",
    lifespan=lifespan,
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://127.0.0.1:5173",
        "http://localhost:5173",
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(projects_router)


@app.get("/api/health")
def health_check():
    return {"status": "ok", "message": "AIVideo Studio API is running!"}
