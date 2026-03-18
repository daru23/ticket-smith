from pydantic_settings import BaseSettings


class Settings(BaseSettings):
    # LLM provider config — swap these to change provider
    llm_provider: str = "claude"
    llm_api_key: str = ""
    llm_model: str = "claude-sonnet-4-6"
    llm_base_url: str = ""  # used for OpenAI-compatible providers (e.g. Ollama, Azure)

    # App config
    database_url: str = "sqlite:///./ticket_smith.db"
    cors_origins: list[str] = ["http://localhost:5173", "http://localhost:3000"]

    class Config:
        env_file = ".env"
        env_file_encoding = "utf-8"


settings = Settings()
