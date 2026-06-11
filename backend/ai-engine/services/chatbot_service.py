"""
AI tutor: uses Google Gemini when GEMINI_API_KEY is set; else OpenAI; else static replies.
Ref: https://ai.google.dev/gemini-api/docs/quickstart
"""
import os
import sys
from pathlib import Path
from typing import Optional

# .env path: backend/ai-engine/.env
_ENV_PATH = Path(__file__).resolve().parent.parent / ".env"

SYSTEM_PROMPT = (
    "You are a friendly AI tutor for an educational platform (EduMorph). "
    "Help students with: explaining concepts (programming, math, courses), "
    "study tips, what to learn next, and motivation. "
    "Keep answers clear, concise, and helpful. Use simple language. "
    "If they ask about courses or recommendations, suggest they check the Recommendations page too."
)


def _load_env() -> None:
    if _ENV_PATH.exists():
        try:
            from dotenv import load_dotenv
            load_dotenv(dotenv_path=_ENV_PATH, override=True)
        except Exception:
            pass


def _read_key_from_file(key_name: str, key_prefix: str = "") -> Optional[str]:
    """Read API key directly from .env file."""
    if not _ENV_PATH.exists():
        return None
    try:
        text = _ENV_PATH.read_text(encoding="utf-8-sig")
        key_upper = key_name.upper()
        for line in text.splitlines():
            line = line.strip()
            if line.startswith("#") or "=" not in line:
                continue
            k, _, v = line.partition("=")
            if k.strip().upper() == key_upper:
                key = (v.strip().strip('"').strip("'").replace("\r", "").replace("\n", "").lstrip("\ufeff"))
                return key if key and (not key_prefix or key_prefix in key) else None
    except Exception:
        pass
    return None


def _get_gemini_key() -> Optional[str]:
    _load_env()
    key = (os.getenv("GEMINI_API_KEY") or "").strip().replace("\r", "").replace("\n", "").lstrip("\ufeff")
    if key:
        return key
    return _read_key_from_file("GEMINI_API_KEY")


def _get_openai_key() -> Optional[str]:
    _load_env()
    key = (os.getenv("OPENAI_API_KEY") or "").strip().replace("\r", "").replace("\n", "").lstrip("\ufeff")
    if key and "sk-" in key:
        return key
    return _read_key_from_file("OPENAI_API_KEY", "sk-")


_chatbot_instance: Optional["ChatbotService"] = None


def get_chatbot_service() -> "ChatbotService":
    global _chatbot_instance
    if _chatbot_instance is None:
        _chatbot_instance = ChatbotService()
        mode = _chatbot_instance._mode
        print(f"[ChatbotService] Mode: {mode}", file=sys.stderr, flush=True)
    return _chatbot_instance


def _static_reply(message: str) -> str:
    """Fallback when no API is configured or both fail."""
    msg = (message or "").strip().lower()
    if not msg:
        return "Ask me anything about your courses or what you should learn next."
    if "recommend" in msg or "suggest" in msg or "next" in msg:
        return "Based on your progress, I recommend checking your personalized recommendations on the dashboard. Focus on topics where you have skill gaps."
    if "explain" in msg or "why" in msg:
        return "Recommendations are based on: (1) your quiz performance and weak areas, (2) similar learners who improved with this content, (3) your learning style. Check the 'Why recommended?' panel for details."
    if "hello" in msg or "hi" in msg:
        return "Hello! I'm your AI tutor. You can ask me about concepts, recommendations, or what to study next."
    if "help" in msg:
        return "I can: explain concepts, suggest next topics, explain why content is recommended, and motivate you. Try asking 'What should I learn next?' or 'Explain loops in Java'."
    return "I've noted your question. Keep learning! For detailed explanations, check the course content and the Explainability panel on your dashboard."


class ChatbotService:
    def __init__(self) -> None:
        self._gemini_client = None
        self._openai_client = None
        self._mode = "static"
        self._ensure_clients()

    def _ensure_clients(self) -> None:
        # Prefer Gemini (free tier available), then OpenAI
        gemini_key = _get_gemini_key()
        if gemini_key:
            try:
                from google import genai
                self._gemini_client = genai.Client(api_key=gemini_key)
                self._mode = "gemini - dynamic replies"
                return
            except Exception as e:
                print(f"[ChatbotService] Gemini client init failed: {e}", file=sys.stderr, flush=True)
        openai_key = _get_openai_key()
        if openai_key:
            try:
                from openai import OpenAI
                self._openai_client = OpenAI(api_key=openai_key)
                self._mode = "openai - dynamic replies"
                return
            except Exception as e:
                print(f"[ChatbotService] OpenAI client init failed: {e}", file=sys.stderr, flush=True)
        self._mode = "static replies only (no GEMINI_API_KEY or OPENAI_API_KEY)"

    def _reply_gemini(self, message: str) -> Optional[str]:
        if not self._gemini_client:
            return None
        # Use free-tier model: gemini-2.5-flash (10 RPM, 250 RPD). gemini-2.0-flash can have 0 free quota.
        GEMINI_MODEL = "gemini-2.5-flash"
        try:
            full_content = f"{SYSTEM_PROMPT}\n\nUser: {message.strip()}"
            response = self._gemini_client.models.generate_content(
                model=GEMINI_MODEL,
                contents=full_content,
            )
            if response and response.text:
                return response.text.strip()
        except Exception as e:
            err_str = str(e)
            print(f"[ChatbotService] Gemini API call failed: {e}", file=sys.stderr, flush=True)
            # 429 / quota exceeded: return user-friendly message so UI shows it correctly
            if "429" in err_str or "RESOURCE_EXHAUSTED" in err_str or "quota" in err_str.lower():
                return (
                    "Gemini free-tier quota is used for now. You can try again in a few minutes, "
                    "or add billing at https://ai.google.dev/gemini-api/docs/rate-limits. "
                    "Meanwhile: check your Recommendations and course content for help!"
                )
        return None

    def _reply_openai(self, message: str) -> Optional[str]:
        if not self._openai_client:
            return None
        try:
            response = self._openai_client.chat.completions.create(
                model="gpt-4o-mini",
                messages=[
                    {"role": "system", "content": SYSTEM_PROMPT},
                    {"role": "user", "content": message.strip()},
                ],
                max_tokens=500,
                temperature=0.7,
            )
            reply = (response.choices[0].message.content or "").strip()
            if reply:
                return reply
        except Exception as e:
            print(f"[ChatbotService] OpenAI API call failed: {e}", file=sys.stderr, flush=True)
        return None

    def reply(self, user_id: int, message: str) -> str:
        if not (message or "").strip():
            return "Ask me anything about your courses or what you should learn next."

        # Lazy re-init so key added after server start still works
        if not self._gemini_client and not self._openai_client:
            self._ensure_clients()

        # Try Gemini first, then OpenAI
        reply = self._reply_gemini(message)
        if reply:
            return reply
        reply = self._reply_openai(message)
        if reply:
            return reply
        return _static_reply(message)
