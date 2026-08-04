from datetime import datetime

from fastapi import HTTPException, status
from sqlalchemy import select
from sqlalchemy.ext.asyncio import AsyncSession

from app.models.job_indexing_model import JobIndexing
from app.models.job_profile_model import JobProfile
from app.schemas.job_search import JSearchJobImport
from app.services.llm_extraction import extractJobDetails, text2Schema
from app.services.llm_generation import JD2IdealCandidate
from app.services.llm_ranking import getParamRanks
from app.services.vector_embeddings import generateJobVectors, getStrings


async def import_job(
    db: AsyncSession,
    job: JSearchJobImport,
):
    """
    converts JSearch Job --> JobProfile
    """
    # check job duplication
    stmt = select(JobProfile).where(JobProfile.external_job_id == job.job_id)

    existing = await db.scalar(stmt)

    if existing:
        raise HTTPException(
            status_code=status.HTTP_409_CONFLICT, detail="Job already imported"
        )
    try:
        posted_at = None
        if job.job_posted_at_datetime_utc:
            posted_at = datetime.fromisoformat(
                job.job_posted_at_datetime_utc.replace("Z", "+00:00")
            ).replace(tzinfo=None)

        # creating sqlalchemy object
        # Extracting the fields that comes with JSearch
        job_profile = JobProfile(
            external_job_id=job.job_id,
            source="JSearch",

            EmployerName=job.employer_name,
            publisher=job.job_publisher,
            EmployerWebsite=job.employer_website,
            LogoURL=job.employer_logo,
            
            EmploymentType=job.job_employment_type,
            
            Role_Name=job.job_title,
            Jobdetails=job.job_description or "No Details Available",
            
            JobpostingDate=posted_at,
            
            Location=job.job_location,
            City=job.job_city,
            State=job.job_state,
            Country=job.job_country,
            
            Latitude=job.job_latitude,
            Longitude=job.job_longitude,
            
            ApplyLink=job.job_apply_link,
        )

        job_details = await extractJobDetails(job.job_description)

        job_profile.YOE = job_details.YOE or 1
        job_profile.Salary = job_details.Salary or job.job_salary
        job_profile.salary_currency = job_details.salary_currency 
        # `type` is the workplace enum (Remote/Hybrid/Onsite), not the
        # employment type (Full-time, Contract, etc.).
        job_profile.type = "Remote" if job.job_is_remote else "Onsite"
        job_profile.ONETTTaxonomy = job_details.ONETTTaxonomy
        
        # Generate the Ideal CV
        ideal_cv_raw_text = await JD2IdealCandidate(job.job_description)
        ideal_cv_json = await text2Schema(ideal_cv_raw_text)
        
        job_profile.IdealCV = ideal_cv_json

        # add job profile to db
        db.add(job_profile)
        await db.flush()
        
        # generate embeddings
        # generate weights (to be added to the jobIndex table later)
        job_weights = await getParamRanks(job.job_description)
        
        # generate the list of 8 strings (sentences)
        list_of_strings = getStrings(ideal_cv_json)

        # generate the embeddings
        job_vectors = generateJobVectors(list_of_strings)
        
        db_job_index = JobIndexing(
            job_id=job_profile.id,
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
        
        # commit
        await db.commit()
        await db.refresh(job_profile)
        return job_profile
    
    except Exception:
        await db.rollback()
        raise
    
    
    
    
    
