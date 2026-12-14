import asyncio
import os

from dotenv import load_dotenv
from sqlalchemy import text
from sqlalchemy.ext.asyncio import create_async_engine

# 加载 .env 文件
load_dotenv()

# 获取数据库连接地址
DATABASE_URL = os.getenv("DATABASE_URL")


async def main():
    # 创建异步数据库引擎
    engine = create_async_engine(
        DATABASE_URL,
        echo=True,
        pool_pre_ping=True,
    )

    try:
        # 建立数据库连接
        async with engine.connect() as conn:
            # 查询 PostgreSQL 版本
            result = await conn.execute(
                text("SELECT version()")
            )

            print("\n数据库连接成功！")
            print(result.scalar())

    except Exception as e:
        print("\n数据库连接失败！")
        print(f"错误信息：{e}")

    finally:
        await engine.dispose()


if __name__ == "__main__":
    asyncio.run(main())
