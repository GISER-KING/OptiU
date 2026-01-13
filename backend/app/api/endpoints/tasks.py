from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from typing import List
from app.core.database import get_db
from app.schemas import schemas
from app.services.llm_service import llm_service
from app.services.game_service import game_service
from app.models import models

router = APIRouter()

@router.post("/parse-tasks", response_model=List[schemas.TaskRead])
async def parse_user_input(prompt: str, db: Session = Depends(get_db)):
    # 1. 调用 AI 解析任务
    parsed_tasks = await llm_service.parse_tasks(prompt)
    
    # 2. 存入数据库 (此处假设用户 ID 为 1，实际需从 JWT 获取)
    user_id = 1 
    db_tasks = []
    for task_data in parsed_tasks:
        db_task = models.Task(**task_data, user_id=user_id)
        db.add(db_task)
        db_tasks.append(db_task)
    
    db.commit()
    for t in db_tasks: db.refresh(t)
    return db_tasks

@router.post("/complete-task/{task_id}", response_model=schemas.UserRead)
def complete_task(task_id: int, db: Session = Depends(get_db)):
    task = db.query(models.Task).filter(models.Task.id == task_id).first()
    if not task:
        raise HTTPException(status_code=404, detail="Task not found")
    
    if task.status == "completed":
        return db.query(models.User).filter(models.User.id == task.user_id).first()

    task.status = "completed"
    user = db.query(models.User).filter(models.User.id == task.user_id).first()
    
    if not user:
        raise HTTPException(status_code=404, detail="User not found")
        
    # 记录活动日志 (STAR 法则素材)
    new_log = models.ActivityLog(
        user_id=user.id,
        action=task.task_name,
        result=f"获得了 {task.exp_reward} 点 {task.category} 经验",
        metadata_json={
            "category": task.category,
            "difficulty": task.difficulty,
            "duration": task.suggested_duration_min
        }
    )
    db.add(new_log)
    
    updated_user = game_service.update_user_stats(db, user, task)
    return updated_user
