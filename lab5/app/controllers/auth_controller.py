from fastapi import HTTPException, status
from sqlalchemy.orm import Session

from app.models.user import User
from app.schemas.user import UserRegister, UserLogin, TokenResponse, UserResponse
from app.utils.auth import hash_password, verify_password, create_access_token


class AuthController:
    # ── Register ──────────────────────────────────────────────────────────────
    @staticmethod
    def register(payload: UserRegister, db: Session) -> UserResponse:
        # Check for duplicate email
        if db.query(User).filter(User.email == payload.email).first():
            raise HTTPException(
                status_code=status.HTTP_409_CONFLICT,
                detail="Email is already registered.",
            )

        # Check for duplicate username
        if db.query(User).filter(User.username == payload.username).first():
            raise HTTPException(
                status_code=status.HTTP_409_CONFLICT,
                detail="Username is already taken.",
            )

        new_user = User(
            username=payload.username,
            email=payload.email,
            hashed_password=hash_password(payload.password),
        )
        db.add(new_user)
        db.commit()
        db.refresh(new_user)
        return new_user

    # ── Login ─────────────────────────────────────────────────────────────────
    @staticmethod
    def login(payload: UserLogin, db: Session) -> TokenResponse:
        user = db.query(User).filter(User.email == payload.email).first()

        if not user or not verify_password(payload.password, user.hashed_password):
            raise HTTPException(
                status_code=status.HTTP_401_UNAUTHORIZED,
                detail="Invalid email or password.",
                headers={"WWW-Authenticate": "Bearer"},
            )

        if not user.is_active:
            raise HTTPException(
                status_code=status.HTTP_403_FORBIDDEN,
                detail="Account is disabled.",
            )

        token = create_access_token({"sub": str(user.id), "email": user.email})
        return TokenResponse(access_token=token, user=UserResponse.from_orm(user))

    # ── Get user by id (utility) ───────────────────────────────────────────────
    @staticmethod
    def get_user_by_id(user_id: int, db: Session) -> User:
        user = db.query(User).filter(User.id == user_id).first()
        if not user:
            raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="User not found.")
        return user
