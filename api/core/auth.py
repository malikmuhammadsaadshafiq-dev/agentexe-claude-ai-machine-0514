import os
import hashlib
from datetime import datetime, timedelta
from jose import jwt, JWTError
from passlib.context import CryptContext
from fastapi import Depends, HTTPException, Header
from fastapi.security import OAuth2PasswordBearer
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy import select
from core.database import get_db
from models import User, ApiKey

SECRET_KEY = os.getenv("JWT_SECRET", "dev-secret-change-in-production")
ALGORITHM = "HS256"
ACCESS_EXPIRE_MINS = 60 * 24 * 7  # 7 days

pwd_context = CryptContext(schemes=["bcrypt"], deprecated="auto")
oauth2_scheme = OAuth2PasswordBearer(tokenUrl="/api/auth/login", auto_error=False)


def hash_pw(pw: str) -> str:
    return pwd_context.hash(pw)


def verify_pw(plain: str, hashed: str) -> bool:
    return pwd_context.verify(plain, hashed)


def make_token(user_id: str) -> str:
    exp = datetime.utcnow() + timedelta(minutes=ACCESS_EXPIRE_MINS)
    return jwt.encode({"sub": user_id, "exp": exp}, SECRET_KEY, algorithm=ALGORITHM)


def _sha256(key: str) -> str:
    return hashlib.sha256(key.encode()).hexdigest()


async def get_current_user(
    token: str | None = Depends(oauth2_scheme),
    x_api_key: str | None = Header(default=None),
    db: AsyncSession = Depends(get_db),
) -> User:
    exc = HTTPException(status_code=401, detail="Invalid credentials")
    # Desktop client auth via API key header
    if x_api_key:
        r = await db.execute(select(ApiKey).where(ApiKey.key_hash == _sha256(x_api_key)))
        ak = r.scalar_one_or_none()
        if not ak:
            raise exc
        r2 = await db.execute(select(User).where(User.id == ak.user_id))
        user = r2.scalar_one_or_none()
        if not user:
            raise exc
        return user
    # Dashboard JWT auth
    if not token:
        raise exc
    try:
        payload = jwt.decode(token, SECRET_KEY, algorithms=[ALGORITHM])
        uid: str = payload.get("sub")
        if not uid:
            raise exc
    except JWTError:
        raise exc
    r = await db.execute(select(User).where(User.id == uid))
    user = r.scalar_one_or_none()
    if not user:
        raise exc
    return user
