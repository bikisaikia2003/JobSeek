#learning_schema.py

from pydantic import BaseModel

class LearningSkill(BaseModel):
    skill: str
    frequency: int
    priority: str
    required_by: list[str]


class LearningRoadmapResponse(BaseModel):
    skills: list[LearningSkill]