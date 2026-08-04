# users.py
from uuid import UUID

from fastapi import APIRouter, Depends, File, Form, HTTPException, UploadFile, status
from sqlalchemy import select
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy.orm.attributes import flag_modified

from app.core.database import get_db
from app.dependencies.auth import is_admin
from app.models.auth_model import User
from app.models.job_profile_model import JobProfile
from app.models.user_indexing_model import UserIndexing
from app.models.user_profile_model import UserProfile
from app.schemas.job_profile_schema import JobActionResponse
from app.schemas.job_search import JSearchJobImport
from app.schemas.learning_schema import LearningRoadmapResponse
from app.schemas.user_profile_schema import (
    UserActionResponse,
    UserProfileCreate,
    UserProfileResponse,
    UserProfileUpdate,
)
from app.schemas.user_search_schema import UserResponse

# from app.services.resume_parser import CV2Text,text2Schema
from app.services.document_parser import CV2Text
from app.services.job_importer import import_job
from app.services.json_update_service import deep_update
from app.services.learning_service import get_next_skills
from app.services.llm_extraction import text2Schema
from app.services.llm_feedback import generate_feedback
from app.services.similarity_service import get_matching_jobs
from app.services.user_service import get_all_users_service
from app.services.vector_embeddings import generateJobVectors, getStrings

router = APIRouter(
    prefix="/admin",
    tags=["Admin"],
    dependencies=[Depends(is_admin)], # applies the dependency to all the controllers in the route
)

@router.get(
    "/users",
    response_model=list[UserResponse]
)
async def get_all_users(
    db: AsyncSession = Depends(get_db),
):
    return await get_all_users_service(db)

@router.post(
    "/jobs/import",
    response_model=JobActionResponse,
    status_code=status.HTTP_201_CREATED,
)
async def import_jsearch_job(
    job: JSearchJobImport,
    db: AsyncSession = Depends(get_db)
):
    """
    Import a single JSearch job into the database.
    """
    imported_job = await import_job(
        db=db,
        job=job,
    )
    return {"message": "Job imported successfully", "job_id": imported_job.id}
