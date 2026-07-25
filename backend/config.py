import os
from pydantic import BaseModel

class Settings(BaseModel):
    APP_NAME: str = "Multi-Agent Marketing Brain API"
    VERSION: str = "1.0.0"
    DEBUG: bool = True
    DEEPSEEK_API_KEY: str = os.getenv("DEEPSEEK_API_KEY", "")
    DEEPSEEK_BASE_URL: str = os.getenv("DEEPSEEK_BASE_URL", "https://api.deepseek.com")
    GEMINI_API_KEY: str = os.getenv("GEMINI_API_KEY", "")
    OPENAI_API_KEY: str = os.getenv("OPENAI_API_KEY", "")
    VECTOR_DB_COLLECTION: str = "ad_library_v1"
    CRITIC_MIN_SCORE: int = 70  # Out of 100 to pass

settings = Settings()
