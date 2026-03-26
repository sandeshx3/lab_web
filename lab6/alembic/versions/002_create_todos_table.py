"""create todos table

Revision ID: 002
Revises: 001
Create Date: 2025-01-01 00:01:00
"""
from typing import Sequence, Union
from alembic import op
import sqlalchemy as sa

revision: str = "002"
down_revision: Union[str, None] = "001"
branch_labels = None
depends_on = None


def upgrade() -> None:
    op.create_table(
        "todos",
        sa.Column("id",           sa.Integer(),  nullable=False),
        sa.Column("title",        sa.String(200), nullable=False),
        sa.Column("description",  sa.Text(),      nullable=True),
        sa.Column("is_completed", sa.Boolean(),   nullable=True),
        sa.Column("user_id",      sa.Integer(),   nullable=False),
        sa.Column("created_at",   sa.DateTime(timezone=True),
                  server_default=sa.text("(CURRENT_TIMESTAMP)"), nullable=True),
        sa.Column("updated_at",   sa.DateTime(timezone=True), nullable=True),
        sa.ForeignKeyConstraint(["user_id"], ["users.id"], ondelete="CASCADE"),
        sa.PrimaryKeyConstraint("id"),
    )
    op.create_index("ix_todos_id",      "todos", ["id"],      unique=False)
    op.create_index("ix_todos_user_id", "todos", ["user_id"], unique=False)


def downgrade() -> None:
    op.drop_index("ix_todos_user_id", table_name="todos")
    op.drop_index("ix_todos_id",      table_name="todos")
    op.drop_table("todos")
