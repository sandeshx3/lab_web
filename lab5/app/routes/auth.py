from fastapi import APIRouter, Depends, status
from sqlalchemy.orm import Session

from app.database import get_db
from app.schemas.user import UserRegister, UserLogin, UserResponse, TokenResponse
from app.controllers.auth_controller import AuthController

router = APIRouter()


@router.post(
    "/register",
    response_model=UserResponse,
    status_code=status.HTTP_201_CREATED,
    summary="Register a new user",
)
def register(payload: UserRegister, db: Session = Depends(get_db)):
    """
    Create a new user account.

    - **username**: unique, 3–50 characters  
    - **email**: valid email address  
    - **password**: minimum 6 characters  
    """
    return AuthController.register(payload, db)


@router.post(
    "/login",
    response_model=TokenResponse,
    status_code=status.HTTP_200_OK,
    summary="Login and receive a JWT",
)
def login(payload: UserLogin, db: Session = Depends(get_db)):
    """
    Authenticate with email + password and receive a Bearer token.
    """
    return AuthController.login(payload, db)


@router.get(
    "/user/{user_id}",
    response_model=UserResponse,
    status_code=status.HTTP_200_OK,
    summary="Get user by ID",
)
def get_user(user_id: int, db: Session = Depends(get_db)):
    """
    Fetch a single user's public profile by their ID.
    """
    return AuthController.get_user_by_id(user_id, db)
