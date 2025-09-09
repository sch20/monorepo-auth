from fastapi import APIRouter, Depends, HTTPException, status, Request
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy import select
from ..db import get_db
from ..models import User
from ..schemas import RegisterIn, LoginIn, TokenOut, MessageOut
from ..security import hash_password, verify_password, make_access_token
from ..rate_limit import Limiter
from ..config import settings


router = APIRouter()


login_limiter = Limiter(settings.login_rate_limit)




@router.post("/register", response_model=MessageOut)
async def register(body: RegisterIn, db: AsyncSession = Depends(get_db)):
    """Create a user if email not taken."""
    exists = await db.execute(select(User).where(User.email == body.email))
    if exists.scalar_one_or_none():
        # Do not leak if email exists – generic message
        raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST, detail="Cannot create account.")
    user = User(email=body.email, password_hash=hash_password(body.password))
    db.add(user)
    await db.commit()
    return {"message": "Account created"}




@router.post("/login", response_model=TokenOut)
async def login(request: Request, body: LoginIn, db: AsyncSession = Depends(get_db)):
    """Issue access token for valid credentials; rate-limited by IP."""
    ip = request.client.host if request.client else "unknown"
    key = f"login:{ip}"
    if not login_limiter.allow(key):
        raise HTTPException(status_code=429, detail="Too many attempts. Please try later.")
    q = await db.execute(select(User).where(User.email == body.email))
    user = q.scalar_one_or_none()
    if not user or not verify_password(body.password, user.password_hash):
        raise HTTPException(status_code=status.HTTP_401_UNAUTHORIZED, detail="Invalid credentials")
    token = make_access_token(sub=str(user.id))
    return {"access_token": token, "token_type": "bearer"}