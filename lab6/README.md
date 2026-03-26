# Lab 6 — FastAPI Todo API (per-user, JWT-protected)

A FastAPI backend with JWT authentication and a full-CRUD **Todo** resource scoped to the authenticated user. Todos are stored in a relational DB via SQLAlchemy ORM with Alembic migrations.

---

## Project Structure

```
lab6/
├── app/
│   ├── main.py                        # FastAPI app + CORS + router registration
│   ├── config.py                      # Settings loaded from .env
│   ├── database.py                    # Engine, SessionLocal, Base, get_db()
│   ├── models/
│   │   ├── user.py                    # User ORM model (1-to-many → todos)
│   │   └── todo.py                    # Todo ORM model (FK → user_id)
│   ├── schemas/
│   │   ├── user.py                    # UserRegister, UserLogin, TokenResponse
│   │   └── todo.py                    # TodoCreate, TodoUpdate, TodoResponse, TodoListResponse
│   ├── controllers/
│   │   ├── auth_controller.py         # register(), login()
│   │   └── todo_controller.py         # get_todos(), get_todo(), create, update, delete, toggle
│   ├── routes/
│   │   ├── auth.py                    # POST /register  POST /login  GET /me
│   │   └── todo.py                    # All /todos routes (protected)
│   └── utils/
│       └── auth.py                    # hash_password, verify_password, JWT, get_current_user
├── alembic/
│   ├── env.py
│   ├── script.py.mako
│   └── versions/
│       ├── 001_create_users_table.py
│       └── 002_create_todos_table.py
├── alembic.ini
├── requirements.txt
├── .env.example
└── .gitignore
```

---

## Quick Start

```bash
# 1 — Enter folder & create virtual env
cd lab6
python -m venv venv
source venv/bin/activate      # Windows: venv\Scripts\activate

# 2 — Install dependencies
pip install -r requirements.txt

# 3 — Set up environment
cp .env.example .env
# Edit .env and change SECRET_KEY

# 4 — Run migrations
alembic upgrade head

# 5 — Start the server
uvicorn app.main:app --reload
```

Swagger UI → **http://127.0.0.1:8000/docs**

---

## API Endpoints

### Auth (`/api/auth`)
| Method | Path | Auth | Description |
|--------|------|------|-------------|
| `POST` | `/api/auth/register` | ❌ | Register new user |
| `POST` | `/api/auth/login` | ❌ | Login → JWT token |
| `GET`  | `/api/auth/me` | ✅ | Get current user profile |

### Todos (`/api/todos`) — all require `Authorization: Bearer <token>`
| Method | Path | Description |
|--------|------|-------------|
| `GET`    | `/api/todos/` | List all my todos (filter & paginate) |
| `POST`   | `/api/todos/` | Create a new todo |
| `GET`    | `/api/todos/{id}` | Get a single todo |
| `PATCH`  | `/api/todos/{id}` | Update title / description / status |
| `DELETE` | `/api/todos/{id}` | Delete a todo |
| `PATCH`  | `/api/todos/{id}/toggle` | Toggle completed ↔ incomplete |

---

## Example Flow

### 1. Register
```json
POST /api/auth/register
{ "username": "alice", "email": "alice@example.com", "password": "pass123" }
```

### 2. Login → copy the token
```json
POST /api/auth/login
{ "email": "alice@example.com", "password": "pass123" }
```
Response:
```json
{ "access_token": "<JWT>", "token_type": "bearer", "user": { ... } }
```

### 3. Create a Todo
```
POST /api/todos/
Authorization: Bearer <JWT>

{ "title": "Buy groceries", "description": "Milk, eggs, bread" }
```

### 4. List My Todos
```
GET /api/todos/?completed=false
Authorization: Bearer <JWT>
```
Response:
```json
{ "total": 1, "todos": [ { "id": 1, "title": "Buy groceries", "is_completed": false, ... } ] }
```

---

## Query Parameters — GET /api/todos/
| Param | Type | Default | Description |
|-------|------|---------|-------------|
| `skip` | int | 0 | Pagination offset |
| `limit` | int | 100 | Max items returned |
| `completed` | bool | — | Filter by status |

---

## Switching to PostgreSQL
```bash
pip install psycopg2-binary
# .env
DATABASE_URL=postgresql://user:password@localhost:5432/lab6_db
alembic upgrade head
```

---

## Generate a New Migration
```bash
alembic revision --autogenerate -m "describe change"
alembic upgrade head
```
