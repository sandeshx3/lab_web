from fastapi import APIRouter, Depends, status
from sqlalchemy.orm import Session

from app.database import get_db
from app.schemas.user import UserRegister, UserLogin, UserResponse, TokenResponse
from app.controllers.auth_controller import AuthController
from app.utils.auth import get_current_user
from app.models.user import User

router = APIRouter()


@router.post("/register", response_model=UserResponse, status_code=status.HTTP_201_CREATED,
             summary="Register a new user")
def register(payload: UserRegister, db: Session = Depends(get_db)):
    return AuthController.register(payload, db)


@router.post("/login", response_model=TokenResponse, summary="Login and receive a JWT")
def login(payload: UserLogin, db: Session = Depends(get_db)):
    return AuthController.login(payload, db)


@router.get("/me", response_model=UserResponse, summary="Get current authenticated user")
def me(current_user: User = Depends(get_current_user)):
    """Protected route — requires Authorization: Bearer <token>"""
    return current_user
