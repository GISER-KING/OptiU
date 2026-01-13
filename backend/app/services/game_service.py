from sqlalchemy.orm import Session
from app.models.models import User, Task
from app.schemas.schemas import TaskCreate

class GameEngineService:
    @staticmethod
    def calculate_daily_income(user: User) -> float:
        # O-Coin 产出逻辑：身价产出逻辑
        # 基础工资 = (五维属性之和) * 0.1
        stats_sum = user.cognition + user.vitality + user.charisma + user.grit + user.flow
        return round(stats_sum * 0.1, 2)

    @staticmethod
    def update_user_stats(db: Session, user: User, task: Task):
        # 根据任务类别更新属性
        if task.category == "Cognition":
            user.cognition += task.exp_reward * 0.1
        elif task.category == "Vitality":
            user.vitality += task.exp_reward * 0.1
        elif task.category == "Charisma":
            user.charisma += task.exp_reward * 0.1
        elif task.category == "Grit":
            user.grit += task.exp_reward * 0.1
        elif task.category == "Flow":
            user.flow += task.exp_reward * 0.1
        
        # 奖励少量金币
        user.o_coin_balance += task.difficulty * 2
        
        db.commit()
        db.refresh(user)
        return user

game_service = GameEngineService()
