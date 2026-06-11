"""
Append new interactions to interactions.csv (old + new records).
Used for auto-training: backend sends events, we append; on /train we reload and retrain.
"""
import os
import csv
from datetime import datetime
from pathlib import Path

DATA_DIR = Path(__file__).resolve().parent.parent / "data"
RAW_DIR = DATA_DIR / "raw"
INTERACTIONS_CSV = RAW_DIR / "interactions.csv"
INTERACTIONS_HEADER = ["user_id", "course_id", "event_type", "score_or_rating", "timestamp"]


def _ensure_dir():
    RAW_DIR.mkdir(parents=True, exist_ok=True)


def append_interaction(
    user_id: int,
    course_id: int | None,
    event_type: str,
    score_or_rating: float | None = None,
    payload: dict | None = None,
) -> None:
    _ensure_dir()
    rating = score_or_rating
    if rating is None and payload:
        rating = payload.get("rating") or payload.get("score")
    if rating is None:
        rating = 0.0
    if course_id is None:
        course_id = 0
    row = [user_id, course_id, event_type, rating, datetime.utcnow().isoformat()]
    file_exists = INTERACTIONS_CSV.exists()
    with open(INTERACTIONS_CSV, "a", newline="", encoding="utf-8") as f:
        w = csv.writer(f)
        if not file_exists:
            w.writerow(INTERACTIONS_HEADER)
        w.writerow(row)
