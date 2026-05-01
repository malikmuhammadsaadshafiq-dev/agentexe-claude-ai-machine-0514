import re
from fastapi import HTTPException

# Patterns that trigger an immediate block
BLOCKED_PATTERNS = [
    r"\bsudo\b",
    r"rm\s+-rf",
    r"credit[\s_-]?card",
    r"\bssn\b",
    r"social[\s_-]?security",
    r"password\s*=",
    r"--force-delete",
]

_COMPILED = [re.compile(p, re.IGNORECASE) for p in BLOCKED_PATTERNS]

RATE_LIMITS: dict[str, int] = {"free": 10, "pro": 100}


def check_prompt(text: str) -> None:
    """Raise 400 if prompt contains blocked content."""
    for pat in _COMPILED:
        if pat.search(text):
            raise HTTPException(400, "Prompt contains blocked content")


def _url_allowed(url: str, allowed_apps: list[str]) -> bool:
    if not allowed_apps:
        return True
    return any(app.lower() in url.lower() for app in allowed_apps)


def enforce_domain(url: str, allowed_apps: list[str]) -> None:
    """Raise 403 if URL is not in the task's allowed app list."""
    if url and not _url_allowed(url, allowed_apps):
        raise HTTPException(403, f"URL not in allowed apps: {url}")


async def check_rate_limit(user_id: str, plan: str, db) -> None:
    """Raise 429 if user exceeds their hourly task limit."""
    from datetime import datetime, timedelta
    from sqlalchemy import select, func
    from models import TaskRun

    cutoff = datetime.utcnow() - timedelta(hours=1)
    result = await db.execute(
        select(func.count(TaskRun.id))
        .where(TaskRun.user_id == user_id)
        .where(TaskRun.created_at > cutoff)
    )
    count = result.scalar_one()
    limit = RATE_LIMITS.get(plan, 10)
    if count >= limit:
        raise HTTPException(429, f"Rate limit: {limit} tasks/hour on the {plan} plan")
