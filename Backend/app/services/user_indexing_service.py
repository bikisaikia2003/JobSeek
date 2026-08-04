#user_indexing_service.py
import random
from sqlalchemy.ext.asyncio import AsyncSession
from app.models.user_indexing_model import UserIndexing

def random_vector():
    return [random.uniform(-1,1) for _ in range(384)]

async def create_demo_indexing(
        db: AsyncSession,
        user_id
):
    indexing = UserIndexing(
        user_id=user_id,
        vector_1=random_vector(),
        vector_2=random_vector(),
        vector_3=random_vector(),
        vector_4=random_vector(),
        vector_5=random_vector(),
        vector_6=random_vector(),
        vector_7=random_vector(),
        vector_8=random_vector(),
        vector_9=random_vector(),
        vector_10=random_vector(),
        vector_11=random_vector(),
        vector_12=random_vector(),
        vector_13=random_vector(),
        vector_14=random_vector(),
        vector_15=random_vector(),
        vector_16=random_vector(),
    )

    db.add(indexing)
    
    await db.flush()

    return indexing