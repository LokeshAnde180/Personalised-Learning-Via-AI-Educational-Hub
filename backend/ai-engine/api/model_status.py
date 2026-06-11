from fastapi import APIRouter
import os
import sys
sys.path.insert(0, os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
from services.recommender_service import get_recommender_service

router = APIRouter(prefix="", tags=["model"])


@router.get("/model/status")
def model_status() -> dict:
    svc = get_recommender_service()
    return svc.get_status()


@router.post("/train")
def train() -> dict:
    svc = get_recommender_service()
    return svc.train_and_save()
