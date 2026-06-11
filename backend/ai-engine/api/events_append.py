from fastapi import APIRouter
from pydantic import BaseModel
from typing import Optional, Any
import os
import sys
sys.path.insert(0, os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
from services.events_append_service import append_interaction

router = APIRouter(prefix="", tags=["events"])


class EventPayload(BaseModel):
    user_id: int
    course_id: Optional[int] = None
    event_type: str
    score_or_rating: Optional[float] = None
    payload: Optional[dict] = None


@router.post("/events")
def events_append(p: EventPayload) -> dict:
    append_interaction(
        user_id=p.user_id,
        course_id=p.course_id,
        event_type=p.event_type,
        score_or_rating=p.score_or_rating,
        payload=p.payload,
    )
    return {"status": "ok", "message": "Event appended to interactions CSV"}
