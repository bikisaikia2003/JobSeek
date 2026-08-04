#auth_service.py

from sqlalchemy import select
from sqlalchemy.ext.asyncio import AsyncSession
import bcrypt
from uuid import UUID

from app.models.auth_model import User


async def register_user(
    db: AsyncSession,
    email: str,
    password: str,
):
    # Check if user already exists
    existing_user = await db.scalar(
        select(User).where(User.email == email)
    )

    if existing_user:
        raise ValueError("User already exists")

    # Hash password
    hashed_password = bcrypt.hashpw(
        password.encode("utf-8"),
        bcrypt.gensalt()
    ).decode("utf-8")

    # Create user
    user = User(
        email=email,
        password_hash=hashed_password
    )

    db.add(user)

    await db.commit()
    await db.refresh(user)

    return user


async def login_user(
    db: AsyncSession,
    email: str,
    password: str,
):
    user = await db.scalar(
        select(User).where(User.email == email)
    )

    if not user:
        raise ValueError("Invalid email or password")

    valid = bcrypt.checkpw(
        password.encode("utf-8"),
        user.password_hash.encode("utf-8")
    )

    if not valid:
        raise ValueError("Invalid email or password")

    return user

async def get_user(
    db: AsyncSession,
    user_id: UUID,
):
    user = await db.scalar(
        select(User).where(User.id == user_id)
    )

    return user