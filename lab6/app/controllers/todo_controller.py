from fastapi import HTTPException, status
from sqlalchemy.orm import Session

from app.models.todo import Todo
from app.models.user import User
from app.schemas.todo import TodoCreate, TodoUpdate, TodoResponse, TodoListResponse


class TodoController:

    # ── GET all todos for authenticated user ──────────────────────────────────
    @staticmethod
    def get_todos(
        current_user: User,
        db: Session,
        skip: int = 0,
        limit: int = 100,
        completed: bool | None = None,
    ) -> TodoListResponse:
        query = db.query(Todo).filter(Todo.user_id == current_user.id)

        if completed is not None:
            query = query.filter(Todo.is_completed == completed)

        total = query.count()
        todos = query.order_by(Todo.created_at.desc()).offset(skip).limit(limit).all()

        return TodoListResponse(total=total, todos=todos)

    # ── GET single todo ───────────────────────────────────────────────────────
    @staticmethod
    def get_todo(todo_id: int, current_user: User, db: Session) -> TodoResponse:
        todo = (
            db.query(Todo)
            .filter(Todo.id == todo_id, Todo.user_id == current_user.id)
            .first()
        )
        if not todo:
            raise HTTPException(
                status_code=status.HTTP_404_NOT_FOUND,
                detail=f"Todo with id {todo_id} not found.",
            )
        return todo

    # ── CREATE todo ───────────────────────────────────────────────────────────
    @staticmethod
    def create_todo(payload: TodoCreate, current_user: User, db: Session) -> TodoResponse:
        todo = Todo(
            title=payload.title,
            description=payload.description,
            user_id=current_user.id,
        )
        db.add(todo)
        db.commit()
        db.refresh(todo)
        return todo

    # ── UPDATE todo (PATCH — partial) ─────────────────────────────────────────
    @staticmethod
    def update_todo(
        todo_id: int, payload: TodoUpdate, current_user: User, db: Session
    ) -> TodoResponse:
        todo = (
            db.query(Todo)
            .filter(Todo.id == todo_id, Todo.user_id == current_user.id)
            .first()
        )
        if not todo:
            raise HTTPException(
                status_code=status.HTTP_404_NOT_FOUND,
                detail=f"Todo with id {todo_id} not found.",
            )

        update_data = payload.model_dump(exclude_unset=True)
        for field, value in update_data.items():
            setattr(todo, field, value)

        db.commit()
        db.refresh(todo)
        return todo

    # ── DELETE todo ───────────────────────────────────────────────────────────
    @staticmethod
    def delete_todo(todo_id: int, current_user: User, db: Session) -> dict:
        todo = (
            db.query(Todo)
            .filter(Todo.id == todo_id, Todo.user_id == current_user.id)
            .first()
        )
        if not todo:
            raise HTTPException(
                status_code=status.HTTP_404_NOT_FOUND,
                detail=f"Todo with id {todo_id} not found.",
            )

        db.delete(todo)
        db.commit()
        return {"message": f"Todo {todo_id} deleted successfully."}

    # ── TOGGLE completed ──────────────────────────────────────────────────────
    @staticmethod
    def toggle_todo(todo_id: int, current_user: User, db: Session) -> TodoResponse:
        todo = (
            db.query(Todo)
            .filter(Todo.id == todo_id, Todo.user_id == current_user.id)
            .first()
        )
        if not todo:
            raise HTTPException(
                status_code=status.HTTP_404_NOT_FOUND,
                detail=f"Todo with id {todo_id} not found.",
            )

        todo.is_completed = not todo.is_completed
        db.commit()
        db.refresh(todo)
        return todo
