#json_update_service.py

from sqlalchemy import select
from sqlalchemy.ext.asyncio import AsyncSession


async def deep_update(original:dict, updates:dict):
    for key, value in updates.items():
        if(
            key in original
            and isinstance(original[key],dict)
            and isinstance(value, dict)
        ):
            await deep_update(original[key], value)
        else:
            original[key]=value

    return original
