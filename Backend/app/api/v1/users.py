# users.py
from uuid import UUID

from fastapi import APIRouter, Depends, Form, HTTPException, File, UploadFile
from sqlalchemy import select
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy.orm.attributes import flag_modified
from app.core.database import get_db
from app.models.user_profile_model import UserProfile
from app.models.user_indexing_model import UserIndexing
from app.models.job_profile_model import JobProfile
from app.schemas.user_profile_schema import (
    UserProfileCreate,
    UserActionResponse,
    UserProfileResponse,
    UserProfileUpdate,
)
from app.models.auth_model import User
from app.schemas.job_indexing_schema import JobMatchResponse
from app.services.similarity_service import get_matching_jobs

# from app.services.resume_parser import CV2Text,text2Schema
from app.services.document_parser import CV2Text
from app.services.llm_extraction import text2Schema
from app.services.vector_embeddings import getStrings, generateJobVectors
from app.services.llm_feedback import generate_feedback
from app.services.json_update_service import deep_update
from app.schemas.learning_schema import LearningRoadmapResponse
from app.services.learning_service import get_next_skills
from app.services.json_update_service import deep_update

router = APIRouter(prefix="/users", tags=["Users"])

# Create or Add Api
@router.post("/", response_model=UserActionResponse, status_code=201)
async def create_user_profile(
    user_id: UUID = Form(...),
    file: UploadFile = File(...),
    db: AsyncSession = Depends(get_db),
):
    try:
        # reading the file (raw bytes first) as CV2Text() expects the pdf_bytes
        file_bytes = await file.read()

        # converting pdf bytes to raw text
        print("converting cv to text...")
        raw_text = await CV2Text(file_bytes)

        # generating the json schema from the raw_text using llm
        print("Generating the json schema...")
        profile = await text2Schema(raw_text)
        print("Getting the 8 strings...")
        list_of_strings = getStrings(profile)

        print("Generating the embeddings...")
        user_vectors = generateJobVectors(list_of_strings)

    except Exception as e:
        raise HTTPException(status_code=400, detail=f"failed to process cv: {str(e)}")

    auth_user = await db.get(User, user_id)

    if auth_user is None:
        raise HTTPException(status_code=404, detail="User not found")

    existing_user = await db.scalar(
        select(UserProfile).where(UserProfile.user_id == auth_user.id)
    )

    if existing_user:
        raise HTTPException(status_code=409, detail="User already exists")

    user = UserProfile(
        user_id=auth_user.id,
        username=profile["basics"]["name"],
        email=auth_user.email,
        parsed_profile=profile,
    )

    try:
        db.add(user)

        await db.flush()

        user_index = UserIndexing(
            user_id=user.id,
            # future improvement --> can make generateJobVectors to
            # return a dictionary instead of list.
            user_profile_vector=user_vectors[0],
            education_details_vector=user_vectors[1],
            certifications_and_achievements_vector=user_vectors[2],
            projects_vector=user_vectors[3],
            research_vector=user_vectors[4],
            experiences_vector=user_vectors[5],
            languages_vector=user_vectors[6],
            skills_vector=user_vectors[7],
        )

        db.add(user_index)

        await db.commit()
        await db.refresh(user)

    except Exception:
        await db.rollback()
        raise

    return {"message": "User profile created successfully", "user_id": auth_user.id}


# Endpoint to search for matching jobs
@router.get("/{user_id}/matching-jobs", response_model=list[JobMatchResponse])
async def search_users(
    user_id: UUID, limit: int = 5, db: AsyncSession = Depends(get_db)
):
    results = await get_matching_jobs(
        db=db,
        user_id=user_id,
        limit=limit,
    )

    return results
# Endpoint to get the next skills to learn
@router.get("/{user_id}/next-skills", response_model=LearningRoadmapResponse)
async def next_skills(user_id: UUID, db: AsyncSession = Depends(get_db)):
    return await get_next_skills(db=db, user_id=user_id)


@router.get(
    "/{user_id}/{job_id}/feedback",
)
async def get_job_feedback(
    user_id: UUID,
    job_id: UUID,
    db: AsyncSession = Depends(get_db),
):
    job = await db.scalar(select(JobProfile).where(JobProfile.id == job_id))

    # validate job
    if job is None:
        raise HTTPException(status_code=404, detail="Job not found0")

    user = await db.scalar(select(UserProfile).where(UserProfile.user_id == user_id))

    # validate user
    if user is None:
        raise HTTPException(status_code=404, detail="User not found")

    # get the job description
    job_desc = job.Jobdetails
    # get the user details json
    user_profile_data = user.parsed_profile

    print("Please wait, generating personalized feedback....")

    user_feedback = await generate_feedback(
        user_profile_data=user_profile_data, job_description=job_desc
    )

    return {"message": "feedback generated successfully", "feedback": user_feedback}
# GET USER BY ID
@router.get("/{user_id}", response_model=UserProfileResponse)
async def get_user_profile(user_id: UUID, db: AsyncSession = Depends(get_db)):

    result = await db.execute(select(UserProfile).where(UserProfile.user_id == user_id))

    user = result.scalar_one_or_none()

    if not user:
        raise HTTPException(status_code=404, detail="User not found")

    return user


# UPDATE USER WITH ID: {user_id}
@router.put("/{user_id}", response_model=UserActionResponse, status_code=200)
async def update_user_profile(
    user_id: UUID, payload: UserProfileUpdate, db: AsyncSession = Depends(get_db)
):
    result = await db.execute(select(UserProfile).where(UserProfile.user_id == user_id))

    user = result.scalar_one_or_none()

    if not user:
        raise HTTPException(status_code=404, detail="User not found")
    if payload.username is not None:
        user.username = payload.username
    if payload.email is not None:
        user.email = payload.email
    if payload.parsed_profile is not None:
        user.parsed_profile= await deep_update(
            user.parsed_profile,
            payload.parsed_profile
        )
        flag_modified(user, "parsed_profile")

    try:
        await db.commit()
        await db.refresh(user)
    except Exception:
        await db.rollback()
        raise

    return {"message": "Profile Updated successfully", "user_id": user.id}

# Delete Api
@router.delete("/{user_id}", response_model=UserActionResponse)
async def delete_user_profile(user_id: UUID, db: AsyncSession = Depends(get_db)):
    result = await db.execute(select(UserProfile).where(UserProfile.user_id == user_id))
    user = result.scalar_one_or_none()

    if not user:
        raise HTTPException(status_code=404, detail="User not found")

    try:
        await db.delete(user)
        await db.commit()
    except Exception:
        await db.rollback()
        raise

    return {"message": "Profile deleted successfully", "user_id": user.id}
