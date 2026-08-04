# jobs.py
from fastapi import APIRouter, Depends, HTTPException, status, Query
import httpx
import asyncio
import logging
from uuid import UUID
from app.core.config import settings

from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy import select
from app.core.database import get_db
from app.models.job_profile_model import JobProfile
from app.models.job_indexing_model import JobIndexing
from app.schemas.job_profile_schema import (
    JobProfileCreate,
    JobProfileUpdate,
    JobProfileResponse,
    JobActionResponse,
)
from app.services.llm_generation import JD2IdealCandidate
from app.services.llm_extraction import text2Schema, extractJobDetails
from app.services.llm_ranking import getParamRanks
from app.services.vector_embeddings import getStrings, generateJobVectors

# from app.services.llm_ranking import getParamRanks
from datetime import datetime
import traceback

logger = logging.getLogger(__name__)

router = APIRouter(prefix="/jobs", tags=["Jobs"])


# Find a job using the JSearch API and return it's details
@router.get("/find")
async def find_job(
    query: str = Query(
        ..., description="The job title or keywords (e.g., 'Python developer in Texas')"
    ),
    page: int = Query(1, description="Page number for pagination"),
):
    # JSearch v3 exposes the current job-search endpoint at /search-v2.
    url = "https://jsearch.p.rapidapi.com/search-v2"

    headers = {
        "x-rapidapi-host": "jsearch.p.rapidapi.com",
        "x-rapidapi-key": settings.JSEARCH_API_KEY,
    }

    # Locking num_pages to 1 as requested, but allowing frontend to pass specific page numbers
    params = {"query": query, "page": str(page), "num_pages": "1"}

    timeout = httpx.Timeout(timeout=30.0, connect=15.0)

    async with httpx.AsyncClient(timeout=timeout) as client:
        try:
            # Connection failures are commonly transient, so retry twice before
            # reporting that the upstream service is unavailable.
            for attempt in range(3):
                try:
                    response = await client.get(url, headers=headers, params=params)
                    break
                except (
                    httpx.ConnectError,
                    httpx.ConnectTimeout,
                    httpx.ReadTimeout,
                ) as exc:
                    if attempt == 2:
                        logger.exception(
                            "Unable to reach JSearch after %s attempts", attempt + 1
                        )
                        raise HTTPException(
                            status_code=status.HTTP_503_SERVICE_UNAVAILABLE,
                            detail="The job search service is temporarily unavailable. Please try again shortly.",
                        ) from exc
                    await asyncio.sleep(0.5 * (attempt + 1))

            response.raise_for_status()
            return response.json()

        except httpx.HTTPStatusError as e:
            # JSearch returns a 429 when the RapidAPI plan rate limit is hit
            if e.response.status_code == 429:
                raise HTTPException(status_code=429, detail="API rate limit exceeded.")
            raise HTTPException(
                status_code=e.response.status_code,
                detail=f"Error fetching data from JSearch.ERROR: {e.response.text}",
            )
        except httpx.RequestError as exc:
            logger.exception("JSearch request failed")
            raise HTTPException(
                status_code=status.HTTP_502_BAD_GATEWAY,
                detail="The job search service returned an invalid response.",
            ) from exc


@router.post("/", response_model=JobActionResponse, status_code=201)
async def create_job(payload: JobProfileCreate, db: AsyncSession = Depends(get_db)):
    """Creates a new job and stores it in the database"""
    try:
        print("Generating ideal cv text....")
        ideal_cv_raw_text = await JD2IdealCandidate(payload.Jobdetails)

        print("Structuring Ideal CV to JSON schema....")
        ideal_cv_json = await text2Schema(ideal_cv_raw_text)

        # generate weights (to be added to the jobIndex table later)
        print("Calculating weights...")
        job_weights = await getParamRanks(payload.Jobdetails)
        # generate the list of 8 strings (sentences)
        print("Generating 8 schema sentences....")
        list_of_strings = getStrings(ideal_cv_json)

        # generate the embeddings
        print("Generating vector embeddings")
        job_vectors = generateJobVectors(list_of_strings)

        print("Extracting job metadata...")
        job_details = await extractJobDetails(payload.Jobdetails)

        print("Saving to database...")

        db_job = JobProfile(
            ONETTTaxonomy=job_details.ONETTTaxonomy or "Demo Taxonomy",
            JobpostingDate=datetime.now().replace(tzinfo=None),
            YOE=job_details.YOE or 0,
            Salary=job_details.Salary or 0,
            salary_currency=job_details.salary_currency or "usd",
            type=job_details.type or "Remote",
            Jobdetails=payload.Jobdetails,
            Role_Name=job_details.Role_Name or "Demo Role",
            Location=job_details.Location or "Demo Location",
            IdealCV=ideal_cv_json,
        )

        db.add(db_job)
        # Flush sends the INSERT to the DB and populates db_job.id
        # without committing the transaction yet.
        await db.flush()

        db_job_index = JobIndexing(
            job_id=db_job.id,
            user_profile_vector=job_vectors[0],
            education_details_vector=job_vectors[1],
            certifications_and_achievements_vector=job_vectors[2],
            projects_vector=job_vectors[3],
            research_vector=job_vectors[4],
            experiences_vector=job_vectors[5],
            languages_vector=job_vectors[6],
            skills_vector=job_vectors[7],
            user_profile_weight=job_weights["user_profile"],
            education_details_weight=job_weights["education_details"],
            certifications_and_achievements_weight=job_weights[
                "certifications_and_achievements"
            ],
            projects_weight=job_weights["projects"],
            research_weight=job_weights["research"],
            experiences_weight=job_weights["experiences"],
            languages_weight=job_weights["languages"],
            skills_weight=job_weights["skills"],
        )

        db.add(db_job_index)

        await db.commit()
        await db.refresh(db_job)

        return {"message": "Job created successfully", "job_id": db_job.id}

    except Exception as e:
        await db.rollback()
        # this is for debugging purpose, can remove it
        print("\n--- ERROR TRACEBACK ---")
        traceback.print_exc()
        print("-----------------------\n")

        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"An error occurred: {str(e)}",
        )


# Read one job (return the details of the job with provided id)
@router.get("/{job_id}", response_model=JobProfileResponse, status_code=200)
async def get_job(job_id: UUID, db: AsyncSession = Depends(get_db)):
    result = await db.execute(select(JobProfile).where(JobProfile.id == job_id))

    job = result.scalar_one_or_none()

    if not job:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail=f"No Job found with id:{job_id}. Make sure job id is correct!!",
        )
    return job


# Read all jobs (return all jobs that are listed)
@router.get(
    "/", response_model=list[JobProfileResponse], status_code=status.HTTP_200_OK
)
async def list_jobs(skip: int = 0, limit: int = 10, db: AsyncSession = Depends(get_db)):
    """
    Returns a list of Jobs
    params skip and limit are used for pagination, can remove if not required
    """
    result = await db.execute(select(JobProfile).offset(skip).limit(limit))
    jobs = result.scalars().all()
    return jobs


# Update a Job with id:{job_id}
@router.put(
    "/{job_id}", response_model=JobActionResponse, status_code=status.HTTP_200_OK
)
async def update_job(
    job_id: UUID, payload: JobProfileUpdate, db: AsyncSession = Depends(get_db)
):
    """Updates a job. Also retriggers the llm to generate an updated ideal cv based on
    the new job description."""
    result = await db.execute(select(JobProfile).where(JobProfile.id == job_id))
    job = result.scalar_one_or_none()

    if not job:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND, detail="Job not found!"
        )

    # exclude_unset=True --> so that we only update the fields that the user has sent and not
    # accidentally update other fields
    update_data = payload.model_dump(exclude_unset=True)

    # only regenerate the IdealCV if the job description changed
    if "Jobdetails" in update_data and update_data["Jobdetails"] != job.Jobdetails:
        try:
            print("Job description changed! Regenerating Ideal CV...")
            new_ideal_cv_raw = await JD2IdealCandidate(update_data["Jobdetails"])
            new_ideal_cv_json = await text2Schema(new_ideal_cv_raw)

            update_data["IdealCV"] = new_ideal_cv_json

            # regenerating rankings
            # new_param_ranks = getParamRanks(update_data["jobdetails"])

        except Exception as e:
            raise HTTPException(
                status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
                detail=f"Failed to regenerate Ideal CV based on new Job Details: {str(e)}",
            )

    # Applying the updates to the database model
    for key, value in update_data.items():
        setattr(job, key, value)

    await db.commit()
    await db.refresh(job)

    return {"message": "Job updated successfully", "job_id": job}


# DELETE a job with id:{job_id}
@router.delete("/{job_id}", response_model=JobActionResponse)
async def delete_job(job_id: UUID, db: AsyncSession = Depends(get_db)):
    """Deletes a job from the database"""

    result = await db.execute(select(JobProfile).where(JobProfile.id == job_id))
    job = result.scalar_one_or_none()

    if not job:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND, detail="Job not found"
        )
    try:
        await db.delete(job)
        await db.commit()
    except Exception:
        await db.rollback()
        raise

    return {"message": "Job deleted successfully", "job_id": job.id}
