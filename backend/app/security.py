from datetime import datetime, timedelta, timezone
from typing import Optional
from jose import jwt
from passlib.context import CryptContext
from .config import settings


pwd_context = CryptContext(schemes=["bcrypt"], deprecated="auto")


ALGO = "HS256"




def hash_password(pw: str) -> str:
    return pwd_context.hash(pw)




def verify_password(pw: str, hashed: str) -> bool:
    return pwd_context.verify(pw, hashed)




def make_access_token(sub: str, minutes: int = 60) -> str:
    now = datetime.now(tz=timezone.utc)
    payload = {"sub": sub, "iat": int(now.timestamp()), "exp": int((now + timedelta(minutes=minutes)).timestamp())}
    return jwt.encode(payload, settings.jwt_secret, algorithm=ALGO)




def decode_access_token(token: str) -> Optional[dict]:
    try:
        return jwt.decode(token, settings.jwt_secret, algorithms=[ALGO])
    except Exception:
        return None