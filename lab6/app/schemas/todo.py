from datetime import datetime
from typing import Optional
from pydantic import BaseModel, Field


# ── Create ────────────────────────────────────────────────────────────────────
class TodoCreate(BaseModel):
    title: str       = Field(..., min_length=1, max_length=200, example="Buy groceries")
    description: Optional[str] = Field(None, example="Milk, eggs, bread")


# ── Update (all fields optional for PATCH) ────────────────────────────────────
class TodoUpdate(BaseModel):
    title: Optional[str]       = Field(None, min_length=1, max_length=200)
    description: Optional[str] = None
    is_completed: Optional[bool] = None


# ── Response ──────────────────────────────────────────────────────────────────
class TodoResponse(BaseModel):
    id: int
    title: str
    description: Optional[str]
    is_completed: bool
    user_id: int
    created_at: Optional[datetime] = None
    updated_at: Optional[datetime] = None

    class Config:
        from_attributes = True


# ── List wrapper ──────────────────────────────────────────────────────────────
class TodoListResponse(BaseModel):
    total: int
    todos: list[TodoResponse]
