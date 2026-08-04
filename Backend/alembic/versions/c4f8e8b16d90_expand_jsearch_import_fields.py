"""Expand fields used by JSearch imports.

Revision ID: c4f8e8b16d90
Revises: 6b9a809dca72
Create Date: 2026-07-29
"""

from typing import Sequence, Union

import sqlalchemy as sa
from alembic import op


# revision identifiers, used by Alembic.
revision: str = "c4f8e8b16d90"
down_revision: Union[str, Sequence[str], None] = "6b9a809dca72"
branch_labels: Union[str, Sequence[str], None] = None
depends_on: Union[str, Sequence[str], None] = None


def upgrade() -> None:
    """Allow full external IDs and fractional years of experience."""
    op.alter_column(
        "job_profiles",
        "external_job_id",
        existing_type=sa.VARCHAR(length=150),
        type_=sa.Text(),
        existing_nullable=True,
    )
    op.alter_column(
        "job_profiles",
        "YOE",
        existing_type=sa.INTEGER(),
        type_=sa.Float(),
        existing_nullable=True,
        postgresql_using='"YOE"::double precision',
    )


def downgrade() -> None:
    """Restore the original field types."""
    op.alter_column(
        "job_profiles",
        "YOE",
        existing_type=sa.Float(),
        type_=sa.INTEGER(),
        existing_nullable=True,
        postgresql_using='round("YOE")::integer',
    )
    op.alter_column(
        "job_profiles",
        "external_job_id",
        existing_type=sa.Text(),
        type_=sa.VARCHAR(length=150),
        existing_nullable=True,
    )
