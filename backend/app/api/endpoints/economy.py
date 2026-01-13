from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from app.core.database import get_db
from app.models import models
from app.schemas import schemas
from app.services.game_service import game_service

router = APIRouter()

@router.post("/collect-daily-income", response_model=schemas.UserRead)
def collect_daily_income(user_id: int = 1, db: Session = Depends(get_db)):
    user = db.query(models.User).filter(models.User.id == user_id).first()
    if not user:
        raise HTTPException(status_code=404, detail="User not found")
    
    # 计算收益
    income = game_service.calculate_daily_income(user)
    user.o_coin_balance += income
    
    # 记录日志
    log = models.ActivityLog(
        user_id=user.id,
        action="每日结算",
        result=f"基于身价产出了 {income} O-Coin",
        metadata_json={"income": income}
    )
    db.add(log)
    db.commit()
    db.refresh(user)
    
    return user
