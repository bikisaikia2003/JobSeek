#env.py file

import asyncio
from logging.config import fileConfig
from app.core.config import settings
from sqlalchemy import text

from sqlalchemy import pool
from sqlalchemy.engine import Connection
from sqlalchemy.ext.asyncio import async_engine_from_config
from app.models.user_profile_model import UserProfile
from app.models.user_indexing_model import UserIndexing
from app.models.job_profile_model import JobProfile
from app.models.job_indexing_model import JobIndexing
from app.models.auth_model import User
from app.models.base import Base

from alembic import context

# this is the Alembic Config object, which provides
# access to the values within the .ini file in use.
config = context.config
config.set_main_option(
    "sqlalchemy.url",
    settings.database_url.replace("%", "%%")
)

print("Alembic URL:", config.get_main_option("sqlalchemy.url"))

# Interpret the config file for Python logging.
# This line sets up loggers basically.
if config.config_file_name is not None:
    fileConfig(config.config_file_name)


# add your model's MetaData object here
# for 'autogenerate' support
# from myapp import mymodel
# target_metadata = mymodel.Base.metadata
target_metadata = Base.metadata

for table in Base.metadata.tables:
    print(table)
# other values from the config, defined by the needs of env.py,
# can be acquired:
# my_important_option = config.get_main_option("my_important_option")
# ... etc.


def run_migrations_offline() -> None:
    """Run migrations in 'offline' mode.

    This configures the context with just a URL
    and not an Engine, though an Engine is acceptable
    here as well.  By skipping the Engine creation
    we don't even need a DBAPI to be available.

    Calls to context.execute() here emit the given string to the
    script output.

    """
    url = config.get_main_option("sqlalchemy.url")
    context.configure(
        url=url,
        target_metadata=target_metadata,
        literal_binds=True,
        dialect_opts={"paramstyle": "named"},
    )

    with context.begin_transaction():
        context.run_migrations()


def do_run_migrations(connection: Connection) -> None:
    context.configure(connection=connection, target_metadata=target_metadata)

    with context.begin_transaction():
        context.run_migrations()


async def run_async_migrations() -> None:
    """In this scenario we need to create an Engine
    and associate a connection with the context.

    """

    connectable = async_engine_from_config(
        config.get_section(config.config_ini_section, {}),
        prefix="sqlalchemy.",
        poolclass=pool.NullPool,
    )

    async with connectable.connect() as connection:
        result = await connection.execute(text("SELECT current_database();"))
        print("DATABASE:", result.scalar())

        result = await connection.execute(text("SELECT current_schema();"))
        print("SCHEMA:", result.scalar())

        result = await connection.execute(text("SELECT current_user;"))
        print("USER:", result.scalar())

        await connection.execute(text("CREATE EXTENSION IF NOT EXISTS vector"))

        print("Before migration")

        await connection.run_sync(do_run_migrations)

        print("Migration finished")

        await connection.commit()

        print("Committed")
        
    await connectable.dispose()


def run_migrations_online() -> None:
    """Run migrations in 'online' mode."""

    asyncio.run(run_async_migrations())


if context.is_offline_mode():
    run_migrations_offline()
else:
    run_migrations_online()