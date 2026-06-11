# EduMorph AI – Learning That Evolves With You

Personalised Learning via AI Educational Hub – An Explainable, Self-Training, Multi-Agent Learning Intelligence Platform.

## Portals (3 only)

1. **Student** – Personalized AI learning, recommendations, AI tutor chatbot, explainable panel  
2. **Admin** – CSV import, AI model status, auto-training  
3. **Instructor** – Performance & insight analytics  

## Quick start

### Prerequisites

- **MySQL** 8: create database `edumorph`, run `database/schema.sql` then `database/seed_data.sql` (or let Spring Boot create tables and DataLoader seed users)
- **Java 17**, **Node 18+**, **Python 3.10+**

### 1. Backend (Spring Boot) – port 8080

```bash
cd backend/springboot-api
# Set DB in src/main/resources/application.yml: url, username, password
mvn spring-boot:run
```

API base: `http://localhost:8080/api`

### 2. AI Engine (Python FastAPI) – port 8000

```bash
cd backend/ai-engine
pip install -r requirements.txt
# Uses archive (2)/udemy_course_data.csv or data/raw/udemy_course_data.csv
uvicorn app:app --host 0.0.0.0 --port 8000
```

First run trains from CSV + synthetic interactions and saves `models/hybrid_model.pkl`. New events append to `data/raw/interactions.csv`; `/train` retrains.

### 3. Frontend (React + Vite) – port 5173

```bash
cd frontend
cp .env.example .env   # VITE_API_URL=http://localhost:8080/api
npm install
npm run dev
```

Open `http://localhost:5173`.

### Login (seed users)

| Role       | Email                  | Password  |
|-----------|------------------------|-----------|
| Student   | student@edumorph.ai    | password  |
| Admin     | admin@edumorph.ai      | password  |
| Instructor| instructor@edumorph.ai| password  |

## CSV & auto-training

- **Initial data**: `archive (2)/udemy_course_data.csv` (Udemy-style: course_id, course_title, url, is_paid, price, num_subscribers, num_reviews, num_lectures, level, content_duration, published_timestamp, subject).
- **Backend**: Admin → CSV Import (upload or “Import default”) loads courses into DB.
- **AI**: Loads same CSV + `data/raw/interactions.csv`. New events (from backend or POST `/events`) append to interactions; `/train` retrains and saves .pkl. Target accuracy 96%+ (validation hit rate).

## Single build (all at once)

From project root:

```bash
# Terminal 1 – MySQL running, then:
cd backend/springboot-api && mvn spring-boot:run

# Terminal 2
cd backend/ai-engine && pip install -r requirements.txt && uvicorn app:app --port 8000

# Terminal 3
cd frontend && npm install && npm run dev
```

Then: login at http://localhost:5173, use Student/Admin/Instructor flows; Admin can import CSV and trigger train.

## Structure

- `frontend/` – React (Vite), .env, 3 portals, routes  
- `backend/springboot-api/` – Auth (JWT), courses, events, recommendations, chat, admin import & model  
- `backend/ai-engine/` – FastAPI: recommend, chat, model/status, train, events append  
- `database/` – schema.sql, seed_data.sql  
- `archive (2)/` – udemy_course_data.csv (preset)  
- `datasets/` – optional copy of CSV  

Endpoints and routes are wired: login/register → role-based redirect; student courses/recommendations/chat; admin import & model; instructor dashboard.
