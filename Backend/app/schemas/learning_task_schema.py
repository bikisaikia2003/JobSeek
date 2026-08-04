#learning_task_schema.py

from uuid import UUID

from pydantic import BaseModel


# -----------------------------
# Subtasks
# -----------------------------

class LearningSubtaskCreate(BaseModel):
    title: str


class LearningSubtaskUpdate(BaseModel):
    completed: bool


class LearningSubtaskResponse(BaseModel):
    id: UUID
    title: str
    completed: bool

    model_config = {
        "from_attributes": True
    }


# -----------------------------
# Learning Task
# -----------------------------

class LearningTaskCreate(BaseModel):
    skill: str
    platform: str
    course_link: str
    estimated_hours: int
    priority: str
    subtasks: list[str] = []


class LearningTaskResponse(BaseModel):
    id: UUID

    skill: str

    platform: str

    course_link: str

    estimated_hours: int

    priority: str

    is_pinned: bool
    
    is_favorite: bool

    progress: int

    completed_lessons: int

    total_lessons: int

    subtasks: list[LearningSubtaskResponse]

    model_config = {
        "from_attributes": True
    }

class LearningTaskUpdate(BaseModel):
    skill: str
    platform: str
    course_link: str
    estimated_hours: int
    priority: str
    subtasks: list[str] = []