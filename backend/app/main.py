from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.api.endpoints import tasks, economy, skills, insights, resume
from app.core.config import get_settings
from app.core.database import engine, Base, SessionLocal
from app.models import models

# 初始化数据库
Base.metadata.create_all(bind=engine)

# 创建默认用户
db = SessionLocal()
if not db.query(models.User).filter(models.User.id == 1).first():
    default_user = models.User(
        id=1,
        username="OptiUser",
        hashed_password="hashed_password_placeholder",
        cognition=10.0,
        vitality=10.0,
        charisma=10.0,
        grit=10.0,
        flow=10.0,
        o_coin_balance=100.0
    )
    db.add(default_user)
    db.commit()
db.close()

settings = get_settings()
app = FastAPI(title=settings.PROJECT_NAME)

# 配置 CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(tasks.router, prefix=f"{settings.API_V1_STR}/tasks", tags=["tasks"])
app.include_router(economy.router, prefix=f"{settings.API_V1_STR}/economy", tags=["economy"])
app.include_router(skills.router, prefix=f"{settings.API_V1_STR}/skills", tags=["skills"])
app.include_router(insights.router, prefix=f"{settings.API_V1_STR}/insights", tags=["insights"])
app.include_router(resume.router, prefix=f"{settings.API_V1_STR}/resume", tags=["resume"])

@app.get("/")
def root():
    return {"message": "Welcome to OptiU API"}