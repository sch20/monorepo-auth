from pydantic import BaseModel
import os


class Settings(BaseModel):
    secret_key: str = os.getenv("SECRET_KEY", "dev-secret")
    jwt_secret: str = os.getenv("JWT_SECRET", "dev-jwt")
    reset_token_secret: str = os.getenv("RESET_TOKEN_SECRET", "dev-reset")
    frontend_origin: str = os.getenv("FRONTEND_ORIGIN", "http://localhost:5173")
    database_url: str = os.getenv("DATABASE_URL", "sqlite+aiosqlite:///./app.db")
    login_rate_limit: int = int(os.getenv("LOGIN_RATE_LIMIT", "5"))
    password_rate_limit: int = int(os.getenv("PASSWORD_RATE_LIMIT", "5"))


settings = Settings()
