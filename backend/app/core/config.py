from pydantic_settings import BaseSettings
from functools import lru_cache
from typing import Optional

class Settings(BaseSettings):
    PROJECT_NAME: str = "OptiU Backend"
    API_V1_STR: str = "/api/v1"
    
    # Database
    DATABASE_URL: str = "sqlite:///./optiu.db"
    
    # Security (Defaults for dev, should be overridden in prod)
    SECRET_KEY: str = "YOUR_SUPER_SECRET_KEY_FOR_JWT"
    ALGORITHM: str = "HS256"
    ACCESS_TOKEN_EXPIRE_MINUTES: int = 30
    
    # AI Model Configuration (Aliyun Bailian / Qwen)
    DASHSCOPE_API_KEY: Optional[str] = None
    MODEL_QWEN_MAX: str = "qwen-max"
    MODEL_QWEN_VL: str = "qwen-vl-max"

    class Config:
        env_file = ".env"

@lru_cache()
def get_settings():
    return Settings()
