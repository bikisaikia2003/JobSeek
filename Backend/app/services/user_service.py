from sqlalchemy import select
from sqlalchemy.ext.asyncio import AsyncSession

from app.models.auth_model import User


async def get_all_users_service(
    db: AsyncSession,
) -> list[User]:
    result = await db.scalars(
        select(User).order_by(User.created_at.desc())
    )

    return result.all()