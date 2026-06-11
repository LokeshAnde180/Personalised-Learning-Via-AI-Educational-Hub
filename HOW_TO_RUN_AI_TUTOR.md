# AI Tutor (dynamic Gemini / OpenAI) రన్ చేయడం

Student Portal లో AI Tutor **dynamic** గా పని చేయాలంటే **మూడు రెండోస్** ఒకసారి run అవాలి.  
**Gemini API key** (recommended) లేదా **OpenAI API key** ఒకటి `.env` లో ఉండాలి.

---

## 1. Python AI Engine (port 8000)

Chat + Recommendations model ఇక్కడ run అవుతుంది. **ఇది run అవకపోతే chatbot ఎప్పుడూ static replies ఇస్తుంది.**

```bash
cd backend/ai-engine
pip install -r requirements.txt
uvicorn app:app --host 0.0.0.0 --port 8000
```

- `.env` ఫైల్ **`backend/ai-engine/.env`** లో ఉండాలి.
- లోపల ఒకటి ఉంచండి:  
  - **Gemini (recommended):** `GEMINI_API_KEY=మీ-గెమిని-కీ` — [Get key](https://ai.google.dev/gemini-api/docs/quickstart)  
  - **OpenAI:** `OPENAI_API_KEY=sk-proj-మీ-కీ`
- టర్మినల్ లో server start తర్వాత ఇలా వస్తుంది:  
  `[ChatbotService] Mode: gemini - dynamic replies`  
  లేదా  
  `[ChatbotService] Mode: openai - dynamic replies`  
  లేదా  
  `[ChatbotService] Mode: static replies only (no GEMINI_API_KEY or OPENAI_API_KEY)`

---

## 2. Spring Boot Backend (port 8080)

Frontend మరియు AI engine మధ్య బ్రిడ్జ్.

```bash
cd backend/springboot-api
mvn spring-boot:run
```

- PostgreSQL DB on (localhost:5432, database: edumorph).

---

## 3. Frontend (Student Portal)

```bash
cd frontend
npm install
npm run dev
```

- Browser లో URL (ఉదా. http://localhost:5173) open చేసి Student గా login చేసి **AI Tutor** క్లిక్ చేయండి.

---

## Order

1. ముందుగా **AI Engine (uvicorn port 8000)** start చేయండి.
2. తర్వాత **Spring Boot (8080)**.
3. తర్వాత **Frontend (npm run dev)**.

ఇప్పుడు chatbot లో ఏది టైప్ చేసినా **Gemini** లేదా **OpenAI** నుంచి dynamic answer వస్తుంది (`.env` లో key సరిగా ఉంటే).

---

## ఇంకా static వస్తే

1. **uvicorn ను `backend/ai-engine` నుంచే run చేయండి**  
   `cd backend/ai-engine` తర్వాత `uvicorn app:app --host 0.0.0.0 --port 8000`
2. ఆ **టర్మినల్** లో ఏమి print అవుతోందో చూడండి:  
   - `Mode: static replies only` → `.env` లో `GEMINI_API_KEY` లేదా `OPENAI_API_KEY` లేదు / తప్పు.  
   - `Gemini API call failed: ...` లేదా `OpenAI API call failed: ...` → key invalid / expired లేదా network error (ఆ error message ను చూడండి).
3. uvicorn ను **stop చేసి మళ్లీ start** చేయండి (కోడ్ / .env మార్పుల తర్వాత).
