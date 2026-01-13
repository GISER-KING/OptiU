from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from app.core.database import get_db
from app.services.llm_service import llm_service
from pydantic import BaseModel
from typing import List

router = APIRouter()

class SkillTreeRequest(BaseModel):
    goal: str

@router.post("/generate")
async def generate_skill_tree(req: SkillTreeRequest):
    tree_data = await llm_service.generate_skill_tree(req.goal)
    if not tree_data:
        raise HTTPException(status_code=500, detail="AI failed to generate skill tree")
    return tree_data
