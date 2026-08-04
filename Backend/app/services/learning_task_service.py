#learning_task_service.py

from uuid import UUID

from fastapi import HTTPException
from sqlalchemy import select
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy.orm import selectinload

from app.models.auth_model import User
from app.models.learning_task_model import LearningTask
from app.models.learning_subtask_model import LearningSubtask

from app.schemas.learning_task_schema import (
    LearningTaskCreate,
    LearningSubtaskCreate,
    LearningSubtaskUpdate,
    LearningTaskUpdate
)
from app.schemas.recent_activity_schema import RecentActivityCreate
from app.services.recent_activity_service import create_activity


#Helper funvtion
def build_task_response(task: LearningTask):
    total = len(task.subtasks)

    completed = sum(
        1
        for subtask in task.subtasks
        if subtask.completed
    )

    progress = (
        round(completed * 100 / total)
        if total > 0
        else 0
    )

    return {
        "id": task.id,
        "skill": task.skill,
        "platform": task.platform,
        "course_link": task.course_link,
        "estimated_hours": task.estimated_hours,
        "priority": task.priority,

        "is_pinned": task.is_pinned,
        "is_favorite": task.is_favorite,

        "progress": progress,
        "completed_lessons": completed,
        "total_lessons": total,
        "subtasks": task.subtasks,
    }

#create_task function
async def create_task(
    db: AsyncSession,
    user_id: UUID,
    payload: LearningTaskCreate,
):
    user = await db.get(User, user_id)

    if user is None:
        raise HTTPException(
            status_code=404,
            detail="User not found",
        )

    task = LearningTask(
        user_id=user.id,
        skill=payload.skill,
        platform=payload.platform,
        course_link=payload.course_link,
        estimated_hours=payload.estimated_hours,
        priority=payload.priority,
    )

    # Create subtasks
    for title in payload.subtasks:
        if title.strip():
            task.subtasks.append(
                LearningSubtask(
                    title=title.strip(),
                )
            )

    db.add(task)

    await db.commit()
    await db.refresh(task)
    result = await db.execute(
        select(LearningTask)
        .options(
            selectinload(LearningTask.subtasks)
        )
        .where(LearningTask.id == task.id)
    )

    task = result.scalar_one()

    await create_activity(
            db=db,
            payload=RecentActivityCreate(
                user_id=user.id,
                title="Learning Task Created",
                subtitle=task.skill,
                redirect_url=f"/dashboard/learning/{task.id}",
            ),
    )
    return build_task_response(task)

#get_all_tasks function
async def get_all_tasks(
    db: AsyncSession,
    user_id: UUID,
):
    result = await db.execute(
        select(LearningTask)
        .options(
            selectinload(
                LearningTask.subtasks
            )
        )
        .where(
            LearningTask.user_id == user_id
        )
    )

    tasks = result.scalars().all()

    return [
        build_task_response(task)
        for task in tasks
    ]

#get_task function
async def get_task(
    db: AsyncSession,
    task_id: UUID,
):
    result = await db.execute(
        select(LearningTask)
        .options(
            selectinload(
                LearningTask.subtasks
            )
        )
        .where(
            LearningTask.id == task_id
        )
    )

    task = result.scalar_one_or_none()

    if task is None:
        raise HTTPException(
            status_code=404,
            detail="Task not found",
        )

    return build_task_response(task)

#delete_task function
async def delete_task(
    db: AsyncSession,
    task_id: UUID,
):
    task = await db.get(
        LearningTask,
        task_id,
    )

    if task is None:
        raise HTTPException(
            status_code=404,
            detail="Task not found",
        )
    await create_activity(
            db=db,
            payload=RecentActivityCreate(
                user_id=task.user_id,
                title="Learning Task Deleted",
                subtitle=task.skill,
                redirect_url="/dashboard/learning",
            ),
    )
    await db.delete(task)

    await db.commit()

    return {
        "message": "Task deleted successfully"
    }

#create_subtask function
async def create_subtask(
    db: AsyncSession,
    task_id: UUID,
    payload: LearningSubtaskCreate,
):
    task = await db.get(
        LearningTask,
        task_id,
    )

    if task is None:
        raise HTTPException(
            status_code=404,
            detail="Task not found",
        )

    subtask = LearningSubtask(
        task_id=task.id,
        title=payload.title,
    )

    db.add(subtask)

    await db.commit()

    await db.refresh(subtask)

    await create_activity(
        db=db,
        payload=RecentActivityCreate(
            user_id=task.user_id,
            title="Learning Step Added",
            subtitle=subtask.title,
            redirect_url=f"/dashboard/learning/{task.id}",
        ),
    )

    return subtask

#toggle_subtask function
async def toggle_subtask(
    db: AsyncSession,
    subtask_id: UUID,
    payload: LearningSubtaskUpdate,
):
    subtask = await db.get(
        LearningSubtask,
        subtask_id,
    )

    if subtask is None:
        raise HTTPException(
            status_code=404,
            detail="Subtask not found",
        )

    subtask.completed = payload.completed

    await db.commit()

    await db.refresh(subtask)

    if payload.completed:
        task = await db.get(
            LearningTask,
            subtask.task_id,
        )
        if task is None:
            raise HTTPException(
                status_code=404,
                detail="Parent task not found",
            )
        
        await create_activity(
            db=db,
            payload=RecentActivityCreate(
                user_id=task.user_id,
                title="Completed Learning Step",
                subtitle=subtask.title,
                redirect_url=f"/dashboard/learning/{subtask.task_id}",
            ),
    )

    return subtask

#delete a subtask
async def delete_subtask(
    db: AsyncSession,
    subtask_id: UUID,
):
    subtask = await db.get(
        LearningSubtask,
        subtask_id,
    )

    if subtask is None:
        raise HTTPException(
            status_code=404,
            detail="Subtask not found",
        )

    task = await db.get(
        LearningTask,
        subtask.task_id,
    )

    await create_activity(
        db=db,
        payload=RecentActivityCreate(
            user_id=task.user_id,
            title="Learning Step Deleted",
            subtitle=subtask.title,
            redirect_url=f"/dashboard/learning/{task.id}",
        ),
    )

    await db.delete(subtask)

    await db.commit()

    return {
        "message": "Subtask deleted successfully"
    }

#toggle pin task
async def toggle_pin_task(
    db: AsyncSession,
    task_id: UUID,
):
    task = await db.get(
        LearningTask,
        task_id,
    )

    if task is None:
        raise HTTPException(
            status_code=404,
            detail="Task not found",
        )

    task.is_pinned = not task.is_pinned

    await db.commit()

    result = await db.execute(
        select(LearningTask)
        .options(
            selectinload(
                LearningTask.subtasks
            )
        )
        .where(
            LearningTask.id == task.id
        )
    )

    task = result.scalar_one()

    await create_activity(
        db=db,
        payload=RecentActivityCreate(
            user_id=task.user_id,
            title=(
                "Pinned Learning Task"
                if task.is_pinned
                else "Unpinned Learning Task"
            ),
            subtitle=task.skill,
            redirect_url=f"/dashboard/learning/{task.id}",
        ),
    )

    return build_task_response(task)


# Edit the task
async def update_task(
    db: AsyncSession,
    task_id: UUID,
    payload: LearningTaskUpdate,
):
    task = await db.get(
        LearningTask,
        task_id,
    )

    if task is None:
        raise HTTPException(
            status_code=404,
            detail="Task not found",
        )

    task.skill = payload.skill
    task.platform = payload.platform
    task.course_link = payload.course_link
    task.estimated_hours = payload.estimated_hours
    task.priority = payload.priority

    await db.commit()

    result = await db.execute(
        select(LearningTask)
        .options(
            selectinload(LearningTask.subtasks)
        )
        .where(LearningTask.id == task.id)
    )

    task = result.scalar_one()

    await create_activity(
        db=db,
        payload=RecentActivityCreate(
            user_id=task.user_id,
            title="Learning Task Updated",
            subtitle=task.skill,
            redirect_url=f"/dashboard/learning/{task.id}",
        ),
    )

    return build_task_response(task)

#change the favourite task
async def toggle_favorite_task(
    db: AsyncSession,
    task_id: UUID,
):
    task = await db.get(
        LearningTask,
        task_id,
    )

    if task is None:
        raise HTTPException(
            status_code=404,
            detail="Task not found",
        )

    task.is_favorite = not task.is_favorite

    await db.commit()

    result = await db.execute(
        select(LearningTask)
        .options(
            selectinload(LearningTask.subtasks)
        )
        .where(
            LearningTask.id == task.id
        )
    )

    task = result.scalar_one()

    await create_activity(
        db=db,
        payload=RecentActivityCreate(
            user_id=task.user_id,
            title=(
                "Added Task to Favorites"
                if task.is_favorite
                else "Removed Task from Favorites"
            ),
            subtitle=task.skill,
            redirect_url=f"/dashboard/learning/{task.id}",
        ),
    )

    return build_task_response(task)