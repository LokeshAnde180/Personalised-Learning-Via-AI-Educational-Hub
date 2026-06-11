from fastapi import APIRouter, Query
from typing import List
import os
import sys
sys.path.insert(0, os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
from services.recommender_service import get_recommender_service

router = APIRouter(prefix="", tags=["recommend"])


@router.get("/recommend")
def recommend(
    user_id: int = Query(..., alias="user_id"),
    top_k: int = Query(10, ge=1, le=50),
) -> List[dict]:
    svc = get_recommender_service()
    return svc.recommend(user_id=user_id, top_k=top_k)
