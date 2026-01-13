# OptiU (奥普优) - 大学生数字孪生养成系统

> **Optimize Your University Life. 算出人生最优解。**

![License](https://img.shields.io/badge/license-MIT-blue.svg)
![Python](https://img.shields.io/badge/Python-3.10%2B-green)
![FastAPI](https://img.shields.io/badge/FastAPI-0.109-009688)
![React](https://img.shields.io/badge/React-18-61DAFB)
![AI Model](https://img.shields.io/badge/AI-Qwen--max-purple)

**OptiU** 是一个结合了 **RPG 游戏化数值体系** 与 **大语言模型 (LLM)** 的个人成长辅助系统。它将现实生活中的学习、运动、社交等行为映射为虚拟数字孪生的五维属性，通过数据驱动的方式帮助大学生克服迷茫、量化成长，并最终将积累的“游戏数据”转化为高含金量的求职简历。

---

## ✨ 核心功能 (Core Features)

### 🎮 数据驾驶舱 (Central Command)
- **科幻视觉体验**: 采用 Cyberpunk/Sci-Fi 风格设计的 UI，全自适应流体布局 (Fluid Layout)，完美适配从手机到超宽屏的各种设备。
- **五维雷达图**: 实时展示用户的 **认知 (Cognition)**、**活力 (Vitality)**、**影响力 (Charisma)**、**坚毅 (Grit)**、**心流 (Flow)** 属性状态。
- **经济系统**: 每日身价结算机制，属性越高，每日产出的 **O-Coin** 越多。

### 🤖 AI 任务量化引擎 (NLP Task Parser)
- 接入 **Qwen-max** 大模型，能够理解复杂的自然语言指令（如：“准备明天的微积分考试，晚上去跑五公里”）。
- **自动拆解与定级**: 自动将复合指令拆解为独立任务，并智能分配属性类别（如：跑步 -> 活力）、计算难度系数与 XP 奖励。

### 🌌 技能导航器 (Skill Navigator)
- **生成式职业规划**: 用户只需输入目标职业（如“全栈工程师”），AI 即可生成包含三个阶段的阶梯式学习路径。
- **可视化卡片**: 每一个学习节点都清晰呈现，点击即可转化为具体行动。

### 🧠 洞察核心 (Insight Core)
- **行为归因分析**: 系统会定期扫描用户的行为日志，利用 RAG 技术分析“行为(Cause)”与“状态(Effect)”之间的隐性关联（例如发现熬夜导致次日效率下降），并给出优化建议。

### 📄 价值变现 (Resume Builder)
- **STAR 简历生成**: 拒绝流水账。AI 自动提取用户历史完成的高价值任务，按照 **STAR 法则 (Situation, Task, Action, Result)** 自动撰写专业的项目经历描述。

---

## 🛠️ 技术栈 (Tech Stack)

### Backend (后端)
- **Framework**: FastAPI (Python) - 高性能、异步支持。
- **Database**: SQLite + SQLAlchemy ORM - 轻量级数据持久化。
- **Validation**: Pydantic V2 - 强类型数据校验。
- **AI Integration**: HTTPX (Async) + 阿里云百炼 API (Qwen-max) - 包含鲁棒的 JSON 容错解析机制。

### Frontend (前端)
- **Core**: React (Vite) + TypeScript.
- **Styling**: Tailwind CSS - 实现全屏自适应与深色科幻主题。
- **Visualization**: Recharts - 动态雷达图渲染。
- **Icons**: Lucide React.

---

## 🚀 快速开始 (Quick Start)

### 前置要求
- Python 3.10+
- Node.js 18+
- 阿里云百炼 API Key (用于驱动 AI 功能)

### 1. 后端启动

```bash
cd backend

# 1. 创建虚拟环境 (推荐)
python -m venv venv
# Windows:
.\venv\Scripts\activate
# Linux/Mac:
source venv/bin/activate

# 2. 安装依赖
pip install -r requirements.txt

# 3. 配置环境变量
# 在 backend 目录下创建 .env 文件，内容如下：
# DASHSCOPE_API_KEY=sk-xxxxxxxxxxxxxxxx

# 4. 启动服务 (自动初始化数据库)
uvicorn app.main:app --reload
```
*后端服务将运行在 `http://localhost:8000`*

### 2. 前端启动

```bash
cd frontend

# 1. 安装依赖
npm install

# 2. 启动开发服务器
npm run dev
```
*前端页面将运行在 `http://localhost:3000`*

---

## 📂 项目结构

```
OptiU/
├── backend/                # FastAPI 后端
│   ├── app/
│   │   ├── api/            # 路由定义 (tasks, economy, skills, etc.)
│   │   ├── core/           # 核心配置 (Config, Database)
│   │   ├── models/         # SQLAlchemy 数据模型
│   │   ├── schemas/        # Pydantic 数据契约
│   │   └── services/       # 业务逻辑 (LLMService, GameService)
│   └── requirements.txt
│
├── frontend/               # React 前端
│   ├── src/
│   │   ├── api/            # Axios 封装
│   │   ├── components/     # UI 组件 (StatsRadar)
│   │   ├── pages/          # 核心页面 (Dashboard, SkillTree...)
│   │   └── types/          # TypeScript 类型定义
│   └── tailwind.config.js
```

---

## 📜 许可证

本项目采用 [MIT License](LICENSE) 许可证。