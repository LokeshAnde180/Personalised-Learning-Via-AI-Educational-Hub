# AI Tutor – Implementation Map

End-to-end flow and mapping for the chatbot (correct & mapped).

---

## Flow overview

```
[Student Browser]  →  [Frontend]  →  [Spring Boot]  →  [AI Engine]  →  [Gemini API]
                         :5173            :8080              :8000
```

---

## 1. Frontend

| Item        | Value |
|------------|--------|
| **Page**   | `frontend/src/pages/student/Chatbot.jsx` |
| **Route**  | `/student/chatbot` (in `App.jsx`) |
| **API**    | `postChat(message)` in `frontend/src/services/api.js` |

**Request:**

- **URL:** `POST ${BASE}/chat` → `http://localhost:8080/api/chat`
- **Headers:** `Content-Type: application/json`, `Authorization: Bearer <token>`
- **Body:** `{ "message": "<user text>" }`

**Response:** `{ "reply": "<AI reply>" }` → shown in chat UI.

---

## 2. Spring Boot (integrator)

| Item        | Value |
|------------|--------|
| **Controller** | `backend/springboot-api/.../ChatbotController.java` |
| **Mapping**    | `POST /api/chat` (context-path `/api` + `@RequestMapping("/chat")`) |
| **Service**    | `AIProxyService.chat(userId, message)` |

**Behaviour:**

- Reads JWT from `Authorization` → gets `userId`.
- Reads `message` from request body.
- Calls AI engine: `POST http://localhost:8000/chat` with body `{ "user_id": <userId>, "message": "<message>" }`.
- Config: `application.yml` → `ai.engine.base-url: http://localhost:8000`.

**Response to frontend:** `200 OK` with `{ "reply": "<from AI engine>" }`.  
On failure: `"AI tutor is temporarily unavailable. Please try again."`

---

## 3. AI Engine (Python FastAPI)

| Item        | Value |
|------------|--------|
| **App**    | `backend/ai-engine/app.py` |
| **Router** | `api/chatbot.py` |
| **Endpoint** | `POST /chat` |

**Request body:** `{ "user_id": <int>, "message": "<string>" }`  
(validators: `user_id` coerced from number or numeric string; `message` default `""`)

**Behaviour:**

- Loads `.env` from `backend/ai-engine/.env` (in `app.py` and chatbot service).
- Uses `GEMINI_API_KEY` first; if missing, `OPENAI_API_KEY`; else static replies.
- `ChatbotService.reply(user_id, message)` → Gemini/OpenAI or static reply.

**Response:** Always `200` with `{ "reply": "<string>" }`.  
On exception: same structure with fallback message (no 500 to integrator).

---

## 4. Chatbot service (Gemini)

| Item        | Value |
|------------|--------|
| **File**   | `backend/ai-engine/services/chatbot_service.py` |
| **Key**    | `GEMINI_API_KEY` in `backend/ai-engine/.env` |
| **Model**  | `gemini-2.0-flash` |

**Order:** Gemini → OpenAI → static replies.

---

## Summary table

| Layer      | URL / action              | Request                         | Response        |
|-----------|---------------------------|----------------------------------|-----------------|
| Frontend  | `POST /api/chat` (8080)   | `{ message }` + Bearer token    | `{ reply }`     |
| Spring    | Proxy to 8000             | `{ user_id, message }`          | `{ reply }`     |
| AI engine | `POST /chat` (8000)       | `{ user_id, message }`          | `{ reply }`     |

Implementation is correct and mapped end-to-end.
