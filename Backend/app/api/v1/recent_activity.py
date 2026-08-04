from uuid import UUID

from fastapi import APIRouter, Depends
from sqlalchemy.ext.asyncio import AsyncSession

from app.core.database import get_db

from app.schemas.recent_activity_schema import (
    RecentActivityCreate,
    RecentActivityResponse,
)

from app.services.recent_activity_service import (
    create_activity,
    get_recent_activities,
)

router = APIRouter(
    prefix="/activities",
    tags=["Recent Activities"],
)


# ---------------------------------------------------------
# Create Activity
# ---------------------------------------------------------

@router.post(
    "/",
    response_model=RecentActivityResponse,
    status_code=201,
)
async def create_recent_activity(
    payload: RecentActivityCreate,
    db: AsyncSession = Depends(get_db),
):
    return await create_activity(
        db=db,
        payload=payload,
    )


# ---------------------------------------------------------
# Get Latest Activities
# ---------------------------------------------------------

@router.get(
    "/users/{user_id}",
    response_model=list[RecentActivityResponse],
)
async def get_user_recent_activities(
    user_id: UUID,
    limit: int = 5,
    db: AsyncSession = Depends(get_db),
):
    return await get_recent_activities(
        db=db,
        user_id=user_id,
        limit=limit,
    )