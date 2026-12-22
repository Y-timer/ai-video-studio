from pathlib import Path

from pydantic_settings import BaseSettings, SettingsConfigDict

# backend/app/core/config.py 向上三级就是 backend/ 目录，这样无论从哪个目录启动都能找到 .env。
BACKEND_DIR = Path(__file__).resolve().parents[2]


class Settings(BaseSettings):
    # 数据库和模型配置全部从 backend/.env 读取，避免把密码和 API Key 写进代码。
    database_url: str
    deepseek_api_key: str = ""
    deepseek_base_url: str = "https://api.deepseek.com"
    deepseek_model: str = "deepseek-flash"

    @property
    def checkpoint_database_url(self) -> str:
        """LangGraph 的 AsyncPostgresSaver 用 psycopg，要普通 postgresql:// URL。"""
        return self.database_url.replace("postgresql+asyncpg://", "postgresql://")

    model_config = SettingsConfigDict(
        env_file=BACKEND_DIR / ".env",
        env_file_encoding="utf-8",
        extra="ignore",
    )


settings = Settings()
