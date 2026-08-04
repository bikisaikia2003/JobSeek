from sqlalchemy import select
from sqlalchemy.ext.asyncio import AsyncSession

from app.models.auth_model import User

# async def get_db_info(
#     db: AsyncSession,
# )