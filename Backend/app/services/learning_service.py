from collections import Counter
from uuid import UUID

from fastapi import HTTPException
from sqlalchemy import select
from sqlalchemy.ext.asyncio import AsyncSession

from app.models.user_profile_model import UserProfile
from app.models.job_profile_model import JobProfile
from app.schemas.learning_schema import (
    LearningRoadmapResponse,
    LearningSkill,
)
from app.services.similarity_service import get_matching_jobs


async def get_next_skills(
    db: AsyncSession,
    user_id: UUID,
    limit: int = 5,
) -> LearningRoadmapResponse:

    # ----------------------------------------------------
    # Load User Profile
    # ----------------------------------------------------

    profile = await db.scalar(
        select(UserProfile).where(
            UserProfile.user_id == user_id
        )
    )

    if profile is None:
        raise HTTPException(
            status_code=404,
            detail="User profile not found"
        )

    parsed_profile = profile.parsed_profile

    # ----------------------------------------------------
    # Extract User Skills
    # ----------------------------------------------------

    user_skills = set()

    for category in parsed_profile.get("skills", []):
        for skill in category.get("keywords", []):
            if isinstance(skill, str):
                user_skills.add(skill.strip().lower())

    # ----------------------------------------------------
    # Get Top Matching Jobs
    # ----------------------------------------------------

    matching_jobs = await get_matching_jobs(
        db=db,
        user_id=user_id,
        limit=limit,
    )

    counter = Counter()
    required_by = {}
    display_names = {}

    # ----------------------------------------------------
    # Process Each Recommended Job
    # ----------------------------------------------------

    for matched_job in matching_jobs:

        job = await db.scalar(
            select(JobProfile).where(
                JobProfile.id == matched_job.job_id
            )
        )

        if job is None:
            continue

        ideal_cv = job.IdealCV or {}

        # Count each skill only once per job
        job_skill_set = set()

        for category in ideal_cv.get("skills", []):

            for skill in category.get("keywords", []):

                if not isinstance(skill, str):
                    continue

                display_name = skill.strip()
                normalized = display_name.lower()

                # Skip if user already has this skill
                if normalized in user_skills:
                    continue

                job_skill_set.add(normalized)

                # Save original casing for display
                if normalized not in display_names:
                    display_names[normalized] = display_name

        # Update frequency after processing one job
        for skill in job_skill_set:

            counter[skill] += 1

            required_by.setdefault(skill, set()).add(
                job.Role_Name
            )

    # ----------------------------------------------------
    # Build Response
    # ----------------------------------------------------

    learning_skills = []

    for skill, frequency in counter.most_common():

        if frequency >= 4:
            priority = "High"
        elif frequency >= 2:
            priority = "Medium"
        else:
            priority = "Low"

        learning_skills.append(
            LearningSkill(
                skill=display_names[skill],
                frequency=frequency,
                priority=priority,
                required_by=sorted(required_by[skill]),
            )
        )

    return LearningRoadmapResponse(
        skills=learning_skills
    )