#saved_jobs.py

from uuid import UUID

from fastapi import APIRouter, Depends
from sqlalchemy.ext.asyncio import AsyncSession

from app.core.database import get_db
from sqlalchemy import select
from sqlalchemy.orm import selectinload
from app.models.saved_job_model import SavedJob
from app.schemas.saved_job_schema import (
    SavedJobCreate,
    SavedJobResponse,
    SavedJobStatusResponse,
    SavedJobDeleteResponse
)

from app.services.saved_job_service import (
    save_job,
    remove_saved_job,
    is_job_saved,
    get_saved_jobs,
)

router = APIRouter(
    prefix="/saved-jobs",
    tags=["Saved Jobs"],
)

@router.post(
    "",
    response_model=SavedJobResponse,
)
async def create_saved_job(
    saved_job: SavedJobCreate,
    db: AsyncSession = Depends(get_db),
):
    created = await save_job(db, saved_job)

    result = await db.execute(
        select(SavedJob)
        .options(selectinload(SavedJob.job))
        .where(SavedJob.id == created.id)
    )

    return result.scalar_one()


@router.delete(
        "",
         response_model=SavedJobDeleteResponse,)
async def delete_saved_job(
    user_id: UUID,
    job_source: str,
    job_id: UUID | None = None,
    external_job_id: str | None = None,
    db: AsyncSession = Depends(get_db),
):
    """Remove a saved job."""

    deleted = await remove_saved_job(
        db=db,
        user_id=user_id,
        job_source=job_source,
        job_id=job_id,
        external_job_id=external_job_id,
    )

    return {
        "deleted": deleted
    }


@router.get(
    "/status",
    response_model=SavedJobStatusResponse,
)
async def check_saved_job(
    user_id: UUID,
    job_source: str,
    job_id: UUID | None = None,
    external_job_id: str | None = None,
    db: AsyncSession = Depends(get_db),
):
    """Check whether a job is already saved."""

    saved = await is_job_saved(
        db=db,
        user_id=user_id,
        job_source=job_source,
        job_id=job_id,
        external_job_id=external_job_id,
    )

    return {
        "saved": saved
    }



@router.get(
    "/{user_id}",
    response_model=list[SavedJobResponse],
)
async def read_saved_jobs(
    user_id: UUID,
    db: AsyncSession = Depends(get_db),
):
    """Return all saved jobs of a user."""

    return await get_saved_jobs(
        db,
        user_id,
    )


