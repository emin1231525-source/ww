from pydantic_settings import BaseSettings
from typing import Optional


class Settings(BaseSettings):
    APP_NAME: str = "RailOps AI Services"
    DEBUG: bool = False

    DATABASE_URL: str = "postgresql+asyncpg://railops:railops_secret_password@localhost:5432/railops"
    REDIS_URL: str = "redis://:redis_secret_password@localhost:6379/0"

    OPENAI_API_KEY: str = ""
    AI_MODEL: str = "gpt-4o"
    AI_EMBEDDING_MODEL: str = "text-embedding-3-small"

    BACKEND_URL: str = "http://localhost:4000"

    class Config:
        env_file = ".env"
        extra = "allow"


settings = Settings()
