from pydantic_settings import BaseSettings

class BotSettings(BaseSettings):
    TELEGRAM_BOT_TOKEN: str = ""
    BACKEND_URL: str = "http://localhost:3001"
    NEXT_PUBLIC_WEBAPP_URL: str = "http://localhost:3000"

    class Config:
        env_file = ".env"
        extra = "allow"

bot_settings = BotSettings()
