from pydantic_settings import BaseSettings

class Settings(BaseSettings):
    DATABASE_URL: str = "postgresql+asyncpg://starshop:starshop123@localhost:5432/starshop"
    REDIS_URL: str = "redis://localhost:6379"
    JWT_SECRET: str = "secret"
    JWT_ALGORITHM: str = "HS256"
    ADMIN_PASSWORD: str = "admin123"
    TELEGRAM_BOT_TOKEN: str = ""
    INPAY_MERCHANT_ID: str = ""
    INPAY_MERCHANT_TOKEN: str = ""
    INPAY_CALLBACK_URL: str = ""
    APP_PORT: int = 3001

    # TON / Fragment
    TONAPI_KEY: str = ""
    TON_SEED: str = ""
    FRAGMENT_STEL_SSID: str = ""
    FRAGMENT_STEL_DT: str = "-300"
    FRAGMENT_STEL_TOKEN: str = ""
    FRAGMENT_STEL_TON_TOKEN: str = ""

    class Config:
        env_file = ".env"
        extra = "allow"

settings = Settings()
