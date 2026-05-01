import json
import uuid
from datetime import datetime
from fastapi import HTTPException
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy import select, func
from models import TaskRun, TaskStep


async def validate_step(
    task_id: str,
    current_url: str,
    db: AsyncSession,
    user_id: str | None = None,
) -> TaskRun:
    """Validate task state before processing a desktop-client step."""
    r = await db.execute(select(TaskRun).where(TaskRun.id == task_id))
    task = r.scalar_one_or_none()
    if not task:
        raise HTTPException(404, "Task not found")
    if user_id and task.user_id != user_id:
        raise HTTPException(403, "Not your task")
    if task.status == "cancelled":
        raise HTTPException(400, "Task is cancelled")
    if task.status in ("done", "error"):
        raise HTTPException(400, f"Task already {task.status}")

    from core.safety import enforce_domain
    allowed = json.loads(task.allowed_apps_json or "[]")
    enforce_domain(current_url, allowed)

    r2 = await db.execute(
        select(func.count(TaskStep.id)).where(TaskStep.task_run_id == task_id)
    )
    if r2.scalar_one() >= task.max_steps:
        task.status = "done"
        task.finished_at = datetime.utcnow()
        task.summary = "Max steps reached"
        await db.commit()
        raise HTTPException(400, "Max steps reached")

    if task.status == "pending":
        task.status = "running"
        await db.commit()
    return task


async def save_step(
    task_id: str,
    idx: int,
    action: dict,
    screenshot_path: str | None,
    db: AsyncSession,
) -> TaskStep:
    """Persist an action step; mark task done if action is 'done'."""
    step = TaskStep(
        id=str(uuid.uuid4()),
        task_run_id=task_id,
        idx=idx,
        action_type=action["action"],
        action_payload_json=json.dumps(action),
        screenshot_path=screenshot_path,
        reasoning=action.get("reasoning", ""),
    )
    db.add(step)
    if action["action"] == "done":
        r = await db.execute(select(TaskRun).where(TaskRun.id == task_id))
        task = r.scalar_one_or_none()
        if task:
            task.status = "done"
            task.finished_at = datetime.utcnow()
    await db.commit()
    return step
