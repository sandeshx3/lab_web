# Lab 5 — FastAPI Authentication (Register & Login)

A FastAPI backend implementing JWT-based **Register** and **Login** with SQLAlchemy ORM, Alembic migrations, and a clean MVC-style structure.

---

## Project Structure

```
lab5/
├── app/
│   ├── main.py               # FastAPI app + router registration
│   ├── config.py             # Settings (reads .env)
│   ├── database.py           # SQLAlchemy engine + session + Base
│   ├── models/
│   │   └── user.py           # User ORM model
│   ├── schemas/
│   │   └── user.py           # Pydantic request / response schemas
│   ├── controllers/
│   │   └── auth_controller.py # Business logic (register, login)
│   ├── routes/
│   │   └── auth.py           # Route definitions
│   └── utils/
│       └── auth.py           # Password hashing + JWT helpers
├── alembic/
│   ├── env.py
│   ├── script.py.mako
│   └── versions/
│       └── 001_create_users_table.py
├── alembic.ini
├── requirements.txt
├── .env.example
└── .gitignore
```

---

## Quick Start

### 1 — Clone / enter the folder
```bash
cd lab5
```

### 2 — Create a virtual environment
```bash
python -m venv venv
source venv/bin/activate        # Windows: venv\Scripts\activate
```

### 3 — Install dependencies
```bash
pip install -r requirements.txt
```

### 4 — Configure environment
```bash
cp .env.example .env
# Edit .env and set your SECRET_KEY (and DATABASE_URL if using Postgres)
```

### 5 — Run Alembic migrations
```bash
alembic upgrade head
```

### 6 — Start the server
```bash
uvicorn app.main:app --reload
```

The API will be available at **http://127.0.0.1:8000**  
Interactive docs: **http://127.0.0.1:8000/docs**

---

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| `GET` | `/` | Health check |
| `POST` | `/api/auth/register` | Register a new user |
| `POST` | `/api/auth/login` | Login and receive JWT |
| `GET` | `/api/auth/user/{id}` | Get user profile by ID |

### Register
```json
POST /api/auth/register
{
  "username": "john_doe",
  "email": "john@example.com",
  "password": "secret123"
}
```

### Login
```json
POST /api/auth/login
{
  "email": "john@example.com",
  "password": "secret123"
}
```
Response:
```json
{
  "access_token": "<JWT>",
  "token_type": "bearer",
  "user": { "id": 1, "username": "john_doe", "email": "john@example.com", ... }
}
```

---

## Switching to PostgreSQL

1. Install the driver: `pip install psycopg2-binary`
2. Update `.env`:
   ```
   DATABASE_URL=postgresql://user:password@localhost:5432/lab5_db
   ```
3. Re-run migrations: `alembic upgrade head`

---

## Generate a New Migration (after model changes)
```bash
alembic revision --autogenerate -m "describe your change"
alembic upgrade head
```
