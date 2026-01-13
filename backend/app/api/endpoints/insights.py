from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from app.core.database import get_db
from app.models import models
from app.services.llm_service import llm_service
from typing import List

router = APIRouter()

@router.get("/report")
async def get_insight_report(user_id: int = 1, db: Session = Depends(get_db)):
    # 获取最近的 20 条日志作为分析素材
    logs = db.query(models.ActivityLog).filter(models.ActivityLog.user_id == user_id).order_by(models.ActivityLog.timestamp.desc()).limit(20).all()
    
    if not logs:
        return {
            "insight": "目前数据量不足，请先完成一些任务以便系统进行深度分析。",
            "action": "建议今天至少完成 3 个不同类别的任务。"
        }

    # 格式化日志数据给 AI
    history_data = [
        {
            "action": log.action,
            "result": log.result,
            "time": log.timestamp.isoformat()
        } for log in logs
    ]

    report = await llm_service.analyze_behavior({"logs": history_data})
    if not report:
        raise HTTPException(status_code=500, detail="AI failed to analyze behavior")
    
    return report
