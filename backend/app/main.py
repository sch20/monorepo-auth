from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from sqlalchemy import text
from .config import settings
from .db import engine, Base
from .routers import auth, password

app = FastAPI(title="Auth API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=[settings.frontend_origin],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.on_event("startup")
async def on_startup():
    # Ensure tables exist
    async with engine.begin() as conn:
        await conn.run_sync(Base.metadata.create_all)
    # Quick ping check
    async with engine.begin() as conn:
        await conn.execute(text("select 1"))


app.include_router(auth.router)
app.include_router(password.router)


@app.get("/health")
async def health():
    return {"status": "ok"}
