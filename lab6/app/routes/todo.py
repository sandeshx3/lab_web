from typing import Optional

from fastapi import APIRouter, Depends, status
from sqlalchemy.orm import Session

from app.database import get_db
from app.models.user import User
from app.utils.auth import get_current_user
from app.schemas.todo import TodoCreate, TodoUpdate, TodoResponse, TodoListResponse
from app.controllers.todo_controller import TodoController

router = APIRouter()

# Every route in this file requires a valid JWT — enforced via get_current_user


@router.get(
    "/",
    response_model=TodoListResponse,
    summary="List all todos for the authenticated user",
)
def list_todos(
    skip: int = 0,
    limit: int = 100,
    completed: Optional[bool] = None,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db),
):
    """
    Returns all todos belonging to the logged-in user.

    - **skip** / **limit** — pagination  
    - **completed** — optional filter: `true` | `false`
    """
    return TodoController.get_todos(current_user, db, skip, limit, completed)


@router.get(
    "/{todo_id}",
    response_model=TodoResponse,
    summary="Get a single todo by ID",
)
def get_todo(
    todo_id: int,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db),
):
    return TodoController.get_todo(todo_id, current_user, db)


@router.post(
    "/",
    response_model=TodoResponse,
    status_code=status.HTTP_201_CREATED,
    summary="Create a new todo",
)
def create_todo(
    payload: TodoCreate,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db),
):
    return TodoController.create_todo(payload, current_user, db)


@router.patch(
    "/{todo_id}",
    response_model=TodoResponse,
    summary="Partially update a todo",
)
def update_todo(
    todo_id: int,
    payload: TodoUpdate,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db),
):
    return TodoController.update_todo(todo_id, payload, current_user, db)


@router.delete(
    "/{todo_id}",
    status_code=status.HTTP_200_OK,
    summary="Delete a todo",
)
def delete_todo(
    todo_id: int,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db),
):
    return TodoController.delete_todo(todo_id, current_user, db)


@router.patch(
    "/{todo_id}/toggle",
    response_model=TodoResponse,
    summary="Toggle completed status",
)
def toggle_todo(
    todo_id: int,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db),
):
    return TodoController.toggle_todo(todo_id, current_user, db)
