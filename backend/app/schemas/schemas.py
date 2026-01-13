from pydantic import BaseModel
from typing import List, Optional
from datetime import datetime

class TaskBase(BaseModel):
    task_name: str
    category: str
    difficulty: int
    exp_reward: int
    suggested_duration_min: int

class TaskCreate(TaskBase):
    pass

class TaskUpdate(BaseModel):
    status: str

class TaskRead(TaskBase):
    id: int
    status: str
    created_at: datetime
    class Config:
        from_attributes = True

class UserRead(BaseModel):
    id: int
    username: str
    cognition: float
    vitality: float
    charisma: float
    grit: float
    flow: float
    o_coin_balance: float
    class Config:
        from_attributes = True

class ResumeSection(BaseModel):
    title: str
    content: str

class InsightReport(BaseModel):
    insight: str
    action: str
