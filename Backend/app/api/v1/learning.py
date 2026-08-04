#learning.py

from uuid import UUID

from fastapi import APIRouter, Depends
from sqlalchemy.ext.asyncio import AsyncSession

from app.core.database import get_db

from app.schemas.learning_task_schema import (
    LearningTaskCreate,
    LearningTaskResponse,
    LearningSubtaskCreate,
    LearningSubtaskResponse,
    LearningSubtaskUpdate,
    LearningTaskUpdate
)

from app.services.learning_task_service import (
    create_task,
    get_all_tasks,
    get_task,
    delete_task,
    create_subtask,
    toggle_subtask,
    delete_subtask,
    toggle_pin_task,
    update_task,
    toggle_favorite_task
)

router = APIRouter(
    prefix="/learning",
    tags=["Learning"],
)


# ---------------------------------------------------------
# Create Learning Task
# ---------------------------------------------------------

@router.post(
    "/users/{user_id}/tasks",
    response_model=LearningTaskResponse,
    status_code=201,
)
async def create_learning_task(
    user_id: UUID,
    payload: LearningTaskCreate,
    db: AsyncSession = Depends(get_db),
):
    return await create_task(
        db=db,
        user_id=user_id,
        payload=payload,
    )


# ---------------------------------------------------------
# Get All Tasks
# ---------------------------------------------------------

@router.get(
    "/users/{user_id}/tasks",
    response_model=list[LearningTaskResponse],
)
async def get_learning_tasks(
    user_id: UUID,
    db: AsyncSession = Depends(get_db),
):
    return await get_all_tasks(
        db=db,
        user_id=user_id,
    )


# ---------------------------------------------------------
# Get Single Task
# ---------------------------------------------------------

@router.get(
    "/tasks/{task_id}",
    response_model=LearningTaskResponse,
)
async def get_learning_task(
    task_id: UUID,
    db: AsyncSession = Depends(get_db),
):
    return await get_task(
        db=db,
        task_id=task_id,
    )


# ---------------------------------------------------------
# Delete Task
# ---------------------------------------------------------

@router.delete(
    "/tasks/{task_id}",
)
async def remove_learning_task(
    task_id: UUID,
    db: AsyncSession = Depends(get_db),
):
    return await delete_task(
        db=db,
        task_id=task_id,
    )


# ---------------------------------------------------------
# Create Subtask
# ---------------------------------------------------------

@router.post(
    "/tasks/{task_id}/subtasks",
    response_model=LearningSubtaskResponse,
    status_code=201,
)
async def create_learning_subtask(
    task_id: UUID,
    payload: LearningSubtaskCreate,
    db: AsyncSession = Depends(get_db),
):
    return await create_subtask(
        db=db,
        task_id=task_id,
        payload=payload,
    )


# ---------------------------------------------------------
# Toggle Subtask
# ---------------------------------------------------------

@router.patch(
    "/subtasks/{subtask_id}",
    response_model=LearningSubtaskResponse,
)
async def update_learning_subtask(
    subtask_id: UUID,
    payload: LearningSubtaskUpdate,
    db: AsyncSession = Depends(get_db),
):
    return await toggle_subtask(
        db=db,
        subtask_id=subtask_id,
        payload=payload,
    )

# ---------------------------------------------------------
# Delete Subtask
# ---------------------------------------------------------

@router.delete(
    "/subtasks/{subtask_id}",
)
async def remove_learning_subtask(
    subtask_id: UUID,
    db: AsyncSession = Depends(get_db),
):
    return await delete_subtask(
        db=db,
        subtask_id=subtask_id,
    )

#pin learning task
@router.patch(
    "/tasks/{task_id}/pin",
    response_model=LearningTaskResponse,
)
async def pin_learning_task(
    task_id: UUID,
    db: AsyncSession = Depends(get_db),
):
    return await toggle_pin_task(
        db=db,
        task_id=task_id,
    )

#Edit the learning task
@router.patch(
    "/tasks/{task_id}",
    response_model=LearningTaskResponse,
)
async def edit_learning_task(
    task_id: UUID,
    payload: LearningTaskUpdate,
    db: AsyncSession = Depends(get_db),
):
    return await update_task(
        db=db,
        task_id=task_id,
        payload=payload,
    )

#chnage the favourite task status
@router.patch(
    "/tasks/{task_id}/favorite",
    response_model=LearningTaskResponse,
)
async def favorite_learning_task(
    task_id: UUID,
    db: AsyncSession = Depends(get_db),
):
    return await toggle_favorite_task(
        db=db,
        task_id=task_id,
    )
