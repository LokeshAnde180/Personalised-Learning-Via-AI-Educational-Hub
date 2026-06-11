"""
EduMorph AI Engine - FastAPI entry.
Endpoints: /recommend, /chat, /model/status, /train, /events (append for auto-train)
"""
from pathlib import Path
from dotenv import load_dotenv

# Load .env from ai-engine folder (same dir as app.py) so it works regardless of cwd
_env_path = Path(__file__).resolve().parent / ".env"
load_dotenv(dotenv_path=_env_path)

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from api.recommend import router as recommend_router
from api.chatbot import router as chatbot_router
from api.model_status import router as model_router
from api.events_append import router as events_router

app = FastAPI(title="EduMorph AI Engine", version="1.0.0")
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)
app.include_router(recommend_router, tags=["recommend"])
app.include_router(chatbot_router, tags=["chat"])
app.include_router(model_router, tags=["model"])
app.include_router(events_router, tags=["events"])


@app.get("/")
def root():
    return {"service": "EduMorph AI Engine", "status": "running"}
