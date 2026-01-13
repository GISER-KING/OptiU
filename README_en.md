# OptiU - Digital Twin & RPG System for University Life

> **Optimize Your University Life.**

![License](https://img.shields.io/badge/license-MIT-blue.svg)
![Python](https://img.shields.io/badge/Python-3.10%2B-green)
![FastAPI](https://img.shields.io/badge/FastAPI-0.109-009688)
![React](https://img.shields.io/badge/React-18-61DAFB)
![AI Model](https://img.shields.io/badge/AI-Qwen--max-purple)

**OptiU** is a personal growth system that combines **RPG gamification mechanics** with **Large Language Models (LLM)**. It maps real-world activities (studying, exercise, socializing) into virtual attributes of a digital twin, helping university students overcome uncertainty through data-driven feedback and turning "game data" into professional resumes.

---

## ✨ Core Features

### 🎮 Central Command (Data Dashboard)
- **Sci-Fi Visual Experience**: Features a Cyberpunk/Sci-Fi inspired UI with a fully fluid layout, adapting perfectly from mobile devices to ultra-wide screens.
- **Penta-Stats Radar**: Real-time visualization of your **Cognition**, **Vitality**, **Charisma**, **Grit**, and **Flow**.
- **Economy System**: Daily "O-Coin" settlement based on your attribute levels—the higher your stats, the more you earn.

### 🤖 AI Task Parser (NLP Engine)
- Powered by **Qwen-max**, it understands complex natural language inputs (e.g., "Prepare for tomorrow's calculus exam and run 5km tonight").
- **Auto-Decomposition**: Automatically breaks down compound instructions into atomic tasks, assigns attribute categories (e.g., Running -> Vitality), and calculates difficulty/XP rewards.

### 🌌 Skill Navigator
- **Generative Career Planning**: Simply input a target role (e.g., "Full Stack Engineer"), and the AI generates a 3-stage roadmap.
- **Actionable Nodes**: Each learning node is visualized as a card that can be instantly converted into an actionable quest.

### 🧠 Insight Core
- **Behavioral Attribution**: The system periodically scans your activity logs to find hidden correlations between "Cause" (behavior) and "Effect" (status) using RAG techniques, offering personalized advice.

### 📄 Resume Builder
- **STAR Method Generation**: No more generic resumes. The AI extracts high-value tasks from your history and automatically drafts professional project descriptions using the **STAR (Situation, Task, Action, Result)** method.

---

## 🛠️ Tech Stack

### Backend
- **Framework**: FastAPI (Python) - High performance, async support.
- **Database**: SQLite + SQLAlchemy ORM - Lightweight persistence.
- **Validation**: Pydantic V2 - Strong type validation.
- **AI Integration**: HTTPX (Async) + Aliyun DashScope API (Qwen-max) - Robust JSON parsing and error handling.

### Frontend
- **Core**: React (Vite) + TypeScript.
- **Styling**: Tailwind CSS - Fully responsive fluid layout with dark sci-fi theme.
- **Visualization**: Recharts - Dynamic radar charts.
- **Icons**: Lucide React.

---

## 🚀 Quick Start

### Prerequisites
- Python 3.10+
- Node.js 18+
- Aliyun DashScope API Key (for AI features)

### 1. Start Backend

```bash
cd backend

# 1. Create virtual environment (Recommended)
python -m venv venv
# Windows:
.\venv\Scripts\activate
# Linux/Mac:
source venv/bin/activate

# 2. Install dependencies
pip install -r requirements.txt

# 3. Configure Environment Variables
# Create a .env file in the backend directory with:
# DASHSCOPE_API_KEY=sk-xxxxxxxxxxxxxxxx

# 4. Run Server (Auto-initializes database)
uvicorn app.main:app --reload
```
*Backend runs at `http://localhost:8000`*

### 2. Start Frontend

```bash
cd frontend

# 1. Install dependencies
npm install

# 2. Run Dev Server
npm run dev
```
*Frontend runs at `http://localhost:3000`*

---

## 📂 Project Structure

```
OptiU/
├── backend/                # FastAPI Backend
│   ├── app/
│   │   ├── api/            # API Routes (tasks, economy, skills, etc.)
│   │   ├── core/           # Core Config & DB
│   │   ├── models/         # SQLAlchemy Models
│   │   ├── schemas/        # Pydantic Schemas
│   │   └── services/       # Business Logic (LLMService, GameService)
│   └── requirements.txt
│
├── frontend/               # React Frontend
│   ├── src/
│   │   ├── api/            # Axios Setup
│   │   ├── components/     # UI Components (StatsRadar)
│   │   ├── pages/          # Core Pages (Dashboard, SkillTree...)
│   │   └── types/          # TypeScript Types
│   └── tailwind.config.js
```

---

## 📜 License

This project is licensed under the [MIT License](LICENSE).
