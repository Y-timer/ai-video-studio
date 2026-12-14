from pydantic_settings import BaseSettings, SettingsConfigDict

class Settings(BaseSettings):
  database_url: str = (
    "postgresql+asyncpg://aivideo:123456@127.0.0.1:5433/aivideo"
  )
  model_config = SettingsConfigDict(
    env_file=".env", 
    env_file_encoding="utf-8"
  )

settings = Settings()