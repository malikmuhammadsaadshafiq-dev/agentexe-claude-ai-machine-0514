from datetime import datetime
from typing import Literal, Optional
from pydantic import BaseModel, EmailStr


class SignupRequest(BaseModel):
    email: EmailStr
    password: str


class LoginRequest(BaseModel):
    email: EmailStr
    password: str


class TokenResponse(BaseModel):
    access_token: str
    token_type: str = "bearer"


class UserOut(BaseModel):
    id: str
    email: str
    plan: str
    created_at: datetime
    model_config = {"from_attributes": True}


class CreateTaskRequest(BaseModel):
    prompt: str
    allowed_apps: list[str] = []
    max_steps: int = 20


class TaskStepOut(BaseModel):
    id: str
    idx: int
    action_type: str
    action_payload_json: str
    screenshot_path: Optional[str] = None
    reasoning: Optional[str] = None
    created_at: datetime
    model_config = {"from_attributes": True}


class TaskRunOut(BaseModel):
    id: str
    user_id: str
    prompt: str
    status: str
    allowed_apps_json: str
    max_steps: int
    created_at: datetime
    finished_at: Optional[datetime] = None
    summary: Optional[str] = None
    steps: list[TaskStepOut] = []
    model_config = {"from_attributes": True}


class AgentStepRequest(BaseModel):
    task_id: str
    screenshot_b64: str
    current_url: str = ""


class AgentStepResponse(BaseModel):
    action: Literal["click", "type", "scroll", "key", "done"]
    coords: Optional[list[int]] = None
    text: Optional[str] = None
    reasoning: str = ""
