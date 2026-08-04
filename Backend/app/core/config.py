#config.py

from pydantic_settings import BaseSettings


class Settings(BaseSettings):
    database_url: str

    GOOGLE_API_KEY: str 
    GROQ_API_KEY: str
    JSEARCH_API_KEY: str

    model_config = {
        "env_file": ".env",
        "env_file_encoding": "utf-8",
    }


settings = Settings()