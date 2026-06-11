from fastapi import APIRouter
from pydantic import BaseModel, field_validator
import os
import sys
sys.path.insert(0, os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
from services.chatbot_service import get_chatbot_service

router = APIRouter(prefix="", tags=["chat"])


class ChatRequest(BaseModel):
    user_id: int
    message: str = ""

    @field_validator("user_id", mode="before")
    @classmethod
    def coerce_user_id(cls, v):
        if v is None:
            return 0
        if isinstance(v, str) and v.isdigit():
            return int(v)
        return v

    @field_validator("message", mode="before")
    @classmethod
    def coerce_message(cls, v):
        return v if v is not None else ""


@router.post("/chat")
def chat(req: ChatRequest) -> dict:
    """Integrator: Spring Boot POSTs { user_id, message } here; always return { reply }."""
    try:
        svc = get_chatbot_service()
        reply = svc.reply(user_id=req.user_id, message=(req.message or "").strip())
        return {"reply": reply or "Ask me anything about your courses or what to learn next."}
    except Exception as e:
        import traceback
        traceback.print_exc()
        return {"reply": "I'm having a small hiccup. Please try again in a moment."}
