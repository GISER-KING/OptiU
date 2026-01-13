from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from app.core.database import get_db
from app.models import models
from app.services.llm_service import llm_service

router = APIRouter()

@router.get("/generate")
async def generate_resume(user_id: int = 1, db: Session = Depends(get_db)):
    # 获取该用户所有的活动日志（过滤掉每日结算）
    logs = db.query(models.ActivityLog).filter(
        models.ActivityLog.user_id == user_id,
        models.ActivityLog.action != "每日结算"
    ).all()
    
    if not logs:
        raise HTTPException(status_code=400, detail="No activity logs found. Please complete some tasks first.")

    # 格式化日志
    formatted_logs = [
        {
            "action": log.action,
            "result": log.result,
            "metadata": log.metadata_json
        } for log in logs
    ]

    resume_content = await llm_service.generate_star_resume(formatted_logs)
    if not resume_content:
        raise HTTPException(status_code=500, detail="AI failed to generate resume")
    
    return {"content": resume_content}
