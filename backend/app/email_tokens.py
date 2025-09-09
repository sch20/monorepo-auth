from itsdangerous import URLSafeTimedSerializer, BadSignature, SignatureExpired
from .config import settings


serializer = URLSafeTimedSerializer(settings.reset_token_secret)




def make_reset_token(email: str) -> str:
    return serializer.dumps({"email": email})




def parse_reset_token(token: str, max_age: int = 1800) -> str | None:
    try:
        data = serializer.loads(token, max_age=max_age)
        return data.get("email")
    except (BadSignature, SignatureExpired):
        return None