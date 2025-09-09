from fastapi import APIRouter, Depends, HTTPException, status, Request
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy import select
from ..db import get_db
from ..models import User
from ..schemas import PasswordRequestIn, PasswordResetIn, MessageOut
from ..email_tokens import make_reset_token, parse_reset_token
from ..security import hash_password
from ..rate_limit import Limiter
from ..config import settings


router = APIRouter()


pwd_limiter = Limiter(settings.password_rate_limit)




@router.post("/password/request", response_model=MessageOut)
async def password_request(request: Request, body: PasswordRequestIn, db: AsyncSession = Depends(get_db)):
    """Always respond the same; if user exists, log the reset link to server logs."""
    ip = request.client.host if request.client else "unknown"
    if not pwd_limiter.allow(f"pwd:{ip}"):
        raise HTTPException(status_code=429, detail="Too many requests")
    q = await db.execute(select(User).where(User.email == body.email))
    user = q.scalar_one_or_none()
    if user:
        token = make_reset_token(user.email)
        print(f"[RESET LINK] http://localhost:5173/reset-password?token={token}")
        # Do not confirm existence
    return {"message": "If an account exists, a reset link has been sent."}




@router.post("/password/reset", response_model=MessageOut)
async def password_reset(body: PasswordResetIn, db: AsyncSession = Depends(get_db)):
    email = parse_reset_token(body.token)
    if not email:
        raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST, detail="Invalid or expired token")
    q = await db.execute(select(User).where(User.email == email))
    user = q.scalar_one_or_none()
    if not user:
        # Treat same as invalid to avoid leakage
        raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST, detail="Invalid or expired token")
    user.password_hash = hash_password(body.password)
    await db.commit()
    return {"message": "Password updated"}