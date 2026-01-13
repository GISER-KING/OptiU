from sqlalchemy import Column, Integer, String, Float, JSON, ForeignKey, DateTime
from sqlalchemy.orm import relationship
from app.core.database import Base
import datetime

class User(Base):
    __tablename__ = "users"
    id = Column(Integer, primary_key=True, index=True)
    username = Column(String, unique=True, index=True)
    hashed_password = Column(String)
    
    # Penta-Stats (五维属性)
    cognition = Column(Float, default=10.0)
    vitality = Column(Float, default=10.0)
    charisma = Column(Float, default=10.0)
    grit = Column(Float, default=10.0)
    flow = Column(Float, default=10.0)
    
    # Economy
    o_coin_balance = Column(Float, default=100.0)
    
    tasks = relationship("Task", back_populates="owner")

class Task(Base):
    __tablename__ = "tasks"
    id = Column(Integer, primary_key=True, index=True)
    task_name = Column(String)
    category = Column(String)  # Cognition, Vitality, etc.
    difficulty = Column(Integer)
    exp_reward = Column(Integer)
    suggested_duration_min = Column(Integer)
    status = Column(String, default="pending")  # pending, completed, failed
    created_at = Column(DateTime, default=datetime.datetime.utcnow)
    
    user_id = Column(Integer, ForeignKey("users.id"))
    owner = relationship("User", back_populates="tasks")

class ActivityLog(Base):
    __tablename__ = "activity_logs"
    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("users.id"))
    action = Column(String)
    result = Column(String)
    timestamp = Column(DateTime, default=datetime.datetime.utcnow)
    metadata_json = Column(JSON)  # For STAR resume generation
