#ranking.py

from pydantic import BaseModel

class RankingSchema(BaseModel):
    user_profile: int = 1
    education_details: int = 1
    certifications_and_achievements: int = 1
    projects: int = 1
    research: int = 1
    experiences: int = 1
    languages: int = 1
    skills: int = 1
    
