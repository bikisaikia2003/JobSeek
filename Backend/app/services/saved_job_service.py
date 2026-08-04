from uuid import UUID

from sqlalchemy import and_, select
from sqlalchemy.ext.asyncio import AsyncSession

from app.models.saved_job_model import SavedJob
from app.schemas.saved_job_schema import SavedJobCreate
from sqlalchemy.orm import selectinload

async def save_job(
    db: AsyncSession,
    saved_job: SavedJobCreate,
) -> SavedJob:
    """Save a job if it is not already saved."""

    # Build search conditions
    conditions = [SavedJob.user_id == saved_job.user_id]

    if saved_job.job_source == "Manual":
        conditions.append(SavedJob.job_id == saved_job.job_id)
    else:
        conditions.append(
            SavedJob.external_job_id == saved_job.external_job_id
        )

    # Check whether the job is already saved
    result = await db.execute(
        select(SavedJob).where(and_(*conditions))
    )

    existing = result.scalar_one_or_none()

    if existing:
        return existing

    # Create a new saved job
    new_saved_job = SavedJob(
        user_id=saved_job.user_id,
        job_id=saved_job.job_id,
        external_job_id=saved_job.external_job_id,
        job_source=saved_job.job_source,
    )

    db.add(new_saved_job)
    await db.commit()
    await db.refresh(new_saved_job)

    return new_saved_job


async def remove_saved_job(
    db: AsyncSession,
    user_id: UUID,
    job_source: str,
    job_id: UUID | None = None,
    external_job_id: str | None = None,
) -> bool:
    """Remove a saved job."""

    conditions = [SavedJob.user_id == user_id]

    if job_source == "Manual":
        conditions.append(SavedJob.job_id == job_id)
    else:
        conditions.append(
            SavedJob.external_job_id == external_job_id
        )

    result = await db.execute(
        select(SavedJob).where(and_(*conditions))
    )

    saved_job = result.scalar_one_or_none()

    if not saved_job:
        return False

    await db.delete(saved_job)
    await db.commit()

    return True


async def is_job_saved(
    db: AsyncSession,
    user_id: UUID,
    job_source: str,
    job_id: UUID | None = None,
    external_job_id: str | None = None,
) -> bool:
    """Return True if the job is already saved."""

    conditions = [SavedJob.user_id == user_id]

    if job_source == "Manual":
        conditions.append(SavedJob.job_id == job_id)
    else:
        conditions.append(
            SavedJob.external_job_id == external_job_id
        )

    result = await db.execute(
        select(SavedJob).where(and_(*conditions))
    )

    return result.scalar_one_or_none() is not None


async def get_saved_jobs(
    db: AsyncSession,
    user_id: UUID,
) -> list[SavedJob]:
    """Return all saved jobs of a user."""

    result = await db.execute(
        select(SavedJob).options(
            selectinload(SavedJob.job)
        )
        .where(SavedJob.user_id == user_id)
        .order_by(SavedJob.saved_at.desc())  # Newest first
    )

    return list(result.scalars().all())