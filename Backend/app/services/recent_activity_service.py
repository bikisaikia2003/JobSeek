from uuid import UUID

from sqlalchemy import select
from sqlalchemy.ext.asyncio import AsyncSession

from app.models.recent_activity_model import RecentActivity
from app.schemas.recent_activity_schema import (
    RecentActivityCreate,
)


# ---------------------------------------------------------
# Create Activity
# ---------------------------------------------------------

async def create_activity(
    db: AsyncSession,
    payload: RecentActivityCreate,
):
    activity = RecentActivity(
        user_id=payload.user_id,
        title=payload.title,
        subtitle=payload.subtitle,
        redirect_url=payload.redirect_url,
    )

    db.add(activity)

    await db.commit()

    await db.refresh(activity)

    return activity


# ---------------------------------------------------------
# Get Recent Activities
# ---------------------------------------------------------

async def get_recent_activities(
    db: AsyncSession,
    user_id: UUID,
    limit: int = 5,
):
    result = await db.execute(
        select(RecentActivity)
        .where(
            RecentActivity.user_id == user_id
        )
        .order_by(
            RecentActivity.created_at.desc()
        )
        .limit(limit)
    )

    activities = result.scalars().all()

    return activities