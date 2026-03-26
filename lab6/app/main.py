from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.database import engine, Base
from app.routes import auth, todo

# Create all tables on startup (dev convenience — use Alembic in production)
Base.metadata.create_all(bind=engine)

app = FastAPI(
    title="Lab6 — Todo API",
    description="FastAPI Auth + per-user Todo management with JWT protection",
    version="1.0.0",
)

# ── CORS ──────────────────────────────────────────────────────────────────────
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# ── Routers ───────────────────────────────────────────────────────────────────
app.include_router(auth.router, prefix="/api/auth", tags=["Auth"])
app.include_router(todo.router, prefix="/api/todos", tags=["Todos"])


@app.get("/", tags=["Health"])
def health_check():
    return {"status": "ok", "message": "Lab6 Todo API is running"}
