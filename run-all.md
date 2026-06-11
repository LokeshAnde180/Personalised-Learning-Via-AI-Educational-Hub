# Run EduMorph AI – 3 steps

## 1) MySQL

Create DB and load schema + seed (optional; Spring can create tables and DataLoader seeds users):

```sql
CREATE DATABASE edumorph;
USE edumorph;
SOURCE database/schema.sql;
SOURCE database/seed_data.sql;
```

Set in `backend/springboot-api/src/main/resources/application.yml`:

- `spring.datasource.url`: `jdbc:mysql://localhost:3306/edumorph?…`
- `spring.datasource.username` / `password`

## 2) Backend + AI + Frontend (3 terminals)

**Terminal 1 – Spring Boot (port 8080)**  
`cd backend/springboot-api`  
`mvn spring-boot:run`

**Terminal 2 – AI Engine (port 8000)**  
`cd backend/ai-engine`  
`pip install -r requirements.txt`  
`uvicorn app:app --host 0.0.0.0 --port 8000`

**Terminal 3 – Frontend (port 5173)**  
`cd frontend`  
`npm install`  
`npm run dev`

## 3) Login

Open http://localhost:5173

- **Student**: student@edumorph.ai / password  
- **Admin**: admin@edumorph.ai / password  
- **Instructor**: instructor@edumorph.ai / password  

Admin: Import default CSV (archive CSV) then trigger training. Student: view recommendations and AI tutor.
