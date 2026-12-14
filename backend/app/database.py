from collections.abc import AsyncGenerator

from sqlalchemy.ext.asyncio import (
    AsyncSession,
    async_sessionmaker,
    create_async_engine,
)
from sqlalchemy.orm import DeclarativeBase

from app.core.config import settings

# 项目使用 asyncpg 异步驱动，因此必须使用 create_async_engine。
engine = create_async_engine(settings.database_url, echo=False)

# async_sessionmaker 用来创建 AsyncSession；expire_on_commit=False 让提交后对象仍然可读。
SessionLocal = async_sessionmaker(
    bind=engine,
    class_=AsyncSession,
    expire_on_commit=False,
)


class Base(DeclarativeBase):
    pass


async def get_db() -> AsyncGenerator[AsyncSession, None]:
    """FastAPI 依赖：每个请求创建一个 AsyncSession，请求结束后自动关闭。"""
    async with SessionLocal() as db:
        yield db
