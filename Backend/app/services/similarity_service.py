# similarity_service.py

from typing import Any, Dict, List
from uuid import UUID

from fastapi import HTTPException
from sqlalchemy import select, union
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy.orm import joinedload

from app.models.job_indexing_model import JobIndexing
from app.models.user_indexing_model import UserIndexing
from app.models.user_profile_model import UserProfile
from app.schemas.job_indexing_schema import JobMatchResponse

# async def search_similar_jobs(
#     db: AsyncSession,
#     query_vectors: Dict[str, List[float]],  # expects a dictionary of 8 vectors
#     limit: int = 5,  # return first 5 results by default
# ):
#     # obtain and label the expressions
#     distance_user_profile = JobIndexing.user_profile_vector.cosine_distance(
#         query_vectors["user_profile"]
#     ).label("distance_user_profile")

#     distance_education_details = JobIndexing.education_details_vector.cosine_distance(
#         query_vectors["education_details"]
#     ).label("distance_education_details")

#     distance_certifications_and_achievements = (
#         JobIndexing.certifications_and_achievements_vector.cosine_distance(
#             query_vectors["certifications_and_achievements"]
#         ).label("distance_certifications")
#     )

#     distance_projects = JobIndexing.projects_vector.cosine_distance(
#         query_vectors["projects"]
#     ).label("distance_projects")

#     distance_research = JobIndexing.research_vector.cosine_distance(
#         query_vectors["research"]
#     ).label("distance_research")

#     distance_experiences = JobIndexing.experiences_vector.cosine_distance(
#         query_vectors["experiences"]
#     ).label("distance_experiences")

#     distance_languages = JobIndexing.languages_vector.cosine_distance(
#         query_vectors["languages"]
#     ).label("distance_languages")

#     distance_skills = JobIndexing.skills_vector.cosine_distance(
#         query_vectors["skills"]
#     ).label("distance_skills")

#     weighted_distance = (
#         (distance_user_profile * JobIndexing.user_profile_weight)
#         + (distance_education_details * JobIndexing.education_details_weight)
#         + (
#             distance_certifications_and_achievements
#             * JobIndexing.certifications_and_achievements_weight
#         )
#         + (distance_projects * JobIndexing.projects_weight)
#         + (distance_research * JobIndexing.research_weight)
#         + (distance_experiences * JobIndexing.experiences_weight)
#         + (distance_languages * JobIndexing.languages_weight)
#         + (distance_skills * JobIndexing.skills_weight)
#     )

#     stmt = (
#         select(
#             JobIndexing,
#             distance_user_profile,
#             distance_education_details,
#             distance_certifications_and_achievements,
#             distance_projects,
#             distance_research,
#             distance_experiences,
#             distance_languages,
#             distance_skills,
#         )
#         .options(joinedload(JobIndexing.job))
#         # modification required
#         .order_by(weighted_distance.asc()) # asc is not required, just wrote it for clarity
#         .limit(limit)
#     )

#     result = await db.execute(stmt)
#     return result.all()


async def search_similar_jobs(
    db: AsyncSession, 
    query_vectors: Dict[str, List[float]], 
    limit: int = 10 #
) -> list[tuple]:
    # obtain the cosine distances for each of the categories.
    distance_user_profile = (
        JobIndexing.user_profile_vector
        .cosine_distance(query_vectors["user_profile"])
        .label("distance_user_profile")
    )

    distance_education_details = (
        JobIndexing.education_details_vector
        .cosine_distance(query_vectors["education_details"])
        .label("distance_education_details")
    )

    distance_certifications_and_achievements = (
        JobIndexing.certifications_and_achievements_vector
        .cosine_distance(query_vectors["certifications_and_achievements"])
        .label("distance_certifications")
    )

    distance_projects = (
        JobIndexing.projects_vector
        .cosine_distance(query_vectors["projects"])
        .label("distance_projects")
    )

    distance_research = (
        JobIndexing.research_vector
        .cosine_distance(query_vectors["research"])
        .label("distance_research")
    )
    
    distance_experiences = (
        JobIndexing.experiences_vector
        .cosine_distance(query_vectors["experiences"])
        .label("distance_experiences")
    )
    
    distance_languages = (
        JobIndexing.languages_vector
        .cosine_distance(query_vectors["languages"])
        .label("distance_languages")
    )
    
    distance_skills = (
        JobIndexing.skills_vector
        .cosine_distance(query_vectors["skills"])
        .label("distance_skills")
    )
    
    # find the tok-k job-ids for each category
    top_user_profile = (
        select(JobIndexing.job_id)
        .order_by(distance_user_profile)
        .limit(limit)
    )
    
    top_education_details = (
        select(JobIndexing.job_id)
        .order_by(distance_education_details)
        .limit(limit)
    )
    
    top_certifications_and_achievements = (
        select(JobIndexing.job_id)
        .order_by(distance_certifications_and_achievements)
        .limit(limit)
    )
    
    top_projects = (
        select(JobIndexing.job_id)
        .order_by(distance_projects)
        .limit(limit)
    )

    top_research = (
        select(JobIndexing.job_id)
        .order_by(distance_research)
        .limit(limit)
    )

    top_experiences = (
        select(JobIndexing.job_id)
        .order_by(distance_experiences)
        .limit(limit)
    )

    top_languages = (
        select(JobIndexing.job_id)
        .order_by(distance_languages)
        .limit(limit)
    )

    top_skills = (
        select(JobIndexing.job_id)
        .order_by(distance_skills)
        .limit(limit)
    )
    
    # take the union of all the top jobs in each category
    candidate_jobs = union(
        top_user_profile,
        top_education_details,
        top_certifications_and_achievements,
        top_projects,
        top_research,
        top_experiences,
        top_languages,
        top_skills,
    ).subquery()
    
    stmt = (
        select(
            JobIndexing,
            distance_user_profile,
            distance_education_details,
            distance_certifications_and_achievements,
            distance_projects,
            distance_research,
            distance_experiences,
            distance_languages,
            distance_skills,
        )
        .options(joinedload(JobIndexing.job))
        .where(
            JobIndexing.job_id.in_(
                select(candidate_jobs.c.job_id)
            )
        )
    )
    
    results = await db.execute(stmt)
    return results.all()

def total_score(db_scores: Dict[str, float], job_weights: Dict[str, int]) -> float:
    """
    Calculates the final weighted score using the 8 similarity scores
    already calculated by the database (pgvector).
    Total = W1xScore1 + W2xScore2 + ... + W8xScore8
    """

    weighted_sum = 0.0
    total_possible_weight = 0.0

    for domain, distance in db_scores.items():
        # get the weight for this specific domain
        weight = job_weights.get(domain, 1)  # default to 1 if missing

        # CRITICAL MATH NOTE: pgvector returns "Cosine Distance" (0.0 is a perfect match).
        # We need "Cosine Similarity" (1.0 is a perfect match) to calculate percentages.
        # Formula: Similarity = 1 - Distance
        similarity_score = 1.0 - distance

        # ensure it doesn't go below 0 and above 1
        similarity_score = max(0.0, min(1.0, similarity_score))

        # applying the weight
        weighted_sum += weight * similarity_score

        # keeping track of total weights so that we can normalize out of 100% later
        total_possible_weight += weight

    if total_possible_weight == 0:
        return 0.0

    return (weighted_sum / total_possible_weight) * 100


def prepare_jobs_for_scoring(search_results: list[tuple]) -> list[dict[str, Any]]:
    """
    Prepares the output of search_similar_jobs so that it can be passed
    to give_in_sorted_order()
    """
    jobs = []

    for (
        job_index,
        distance_user_profile,
        distance_education_details,
        distance_certifications,
        distance_projects,
        distance_research,
        distance_experiences,
        distance_languages,
        distance_skills,
    ) in search_results:
        
        jobs.append({
            "job_id": job_index.job_id,
            
            "job_title": getattr(job_index.job, "Role_Name", "Unknown Role"),

            "location": getattr(job_index.job, "Location", ""),

            "salary": getattr(job_index.job, "Salary", 0),

            "job_type": getattr(job_index.job, "type", ""),
            
            "weights": {
                "user_profile": job_index.user_profile_weight,
                "education_details": job_index.education_details_weight,
                "certifications_and_achievements": job_index.certifications_and_achievements_weight,
                "projects": job_index.projects_weight,
                "research": job_index.research_weight,
                "experiences": job_index.experiences_weight,
                "languages": job_index.languages_weight,
                "skills": job_index.skills_weight,
            },
            
            "scores": {
                "user_profile": distance_user_profile,
                "education_details": distance_education_details,
                "certifications_and_achievements": distance_certifications,
                "projects": distance_projects,
                "research": distance_research,
                "experiences": distance_experiences,
                "languages": distance_languages,
                "skills": distance_skills,
            } 
        })
        
    return jobs


def give_in_sorted_order(
    list_of_jobs_with_scores: List[Dict[str, Any]],
) -> List[JobMatchResponse]:
    """
    Takes a list of jobs returned by the database.
    Each job dictionary MUST contain its specific 8 scores and 8 weights.
    Calculates the totals and returns the jobs sorted by highest match.
    """
    results = []

    for job in list_of_jobs_with_scores:
        # Calculate the final weighted ATS score for this specific job
        final_score = total_score(job["scores"], job["weights"])

        results.append(
            JobMatchResponse(
                job_id=job["job_id"],
                job_title=job["job_title"],
                location=job["location"],
                salary=job["salary"],
                job_type=job["job_type"],
                match_percentage=round(final_score, 2),
            )
        )

    # Sort the results based on match_percentage descending (highest first)
    results.sort(key=lambda job: job.match_percentage, reverse=True)

    return results


# helper function to get matching jobs
async def get_matching_jobs(
    db: AsyncSession, user_id: UUID, limit: int = 5
) -> list[dict]:
    """
    Helper function to get the ranked jobs
    """
    profile = await db.scalar(
        select(UserProfile).where(
            UserProfile.user_id == user_id
        )
    )
    
    if profile is None:
        raise HTTPException(
            status_code=404,
            detail="Profile not found"
        )

    user_index = await db.scalar(
    select(UserIndexing).where(
        UserIndexing.user_id == profile.id
        )
    )

    if user_index is None:
        raise HTTPException(
            status_code=404,
            detail="User index not found"
        )
      
    query_vectors = {
        "user_profile": user_index.user_profile_vector,
        "education_details": user_index.education_details_vector,
        "certifications_and_achievements": user_index.certifications_and_achievements_vector,
        "projects": user_index.projects_vector,
        "research": user_index.research_vector,
        "experiences": user_index.experiences_vector,
        "languages": user_index.languages_vector,
        "skills": user_index.skills_vector,
    }

    search_result = await search_similar_jobs(
        db=db, query_vectors=query_vectors, limit=limit
    )

    print(len(search_result))
    print(search_result)

    jobs = prepare_jobs_for_scoring(search_result)
    ranked_jobs = give_in_sorted_order(jobs)
    return ranked_jobs
