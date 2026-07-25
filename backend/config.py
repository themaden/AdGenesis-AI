import os
from pydantic import BaseModel

class Settings(BaseModel):
    APP_NAME: str = "Multi-Agent Marketing Brain API"
    VERSION: str = "1.0.0"
    DEBUG: bool = True
    OPENAI_API_KEY: str = os.getenv("OPENAI_API_KEY", "")
    GEMINI_API_KEY: str = os.getenv("GEMINI_API_KEY", "")
    VECTOR_DB_COLLECTION: str = "ad_library_v1"
    CRITIC_MIN_SCORE: int = 70  # Out of 100 to pass

settings = Settings()
