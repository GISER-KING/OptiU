import httpx
import json
import re
from app.core.config import get_settings

settings = get_settings()

class LLMService:
    def __init__(self):
        self.api_key = settings.DASHSCOPE_API_KEY
        # 使用百炼 OpenAI 兼容接口地址
        self.base_url = "https://dashscope.aliyuncs.com/compatible-mode/v1/chat/completions"

    async def _call_qwen(self, system_prompt: str, user_input: str, json_mode: bool = False):
        """调用真实的 qwen-max API"""
        if not self.api_key:
            # 如果没配置 API Key，返回模拟数据以便前端演示，但在日志中警告
            print("WARNING: DASHSCOPE_API_KEY not found. Using mock response.")
            return None

        headers = {
            "Authorization": f"Bearer {self.api_key}",
            "Content-Type": "application/json"
        }
        
        payload = {
            "model": settings.MODEL_QWEN_MAX,
            "messages": [
                {"role": "system", "content": system_prompt},
                {"role": "user", "content": user_input}
            ],
            "response_format": {"type": "json_object"} if json_mode else {"type": "text"}
        }
        
        async with httpx.AsyncClient(timeout=30.0, proxy=None) as client:
            try:
                response = await client.post(self.base_url, json=payload, headers=headers)
                response.raise_for_status()
                res_json = response.json()
                content = res_json["choices"][0]["message"]["content"]
                return content
            except Exception as e:
                import traceback
                print(f"API Call Error: {e}")
                traceback.print_exc()
                return None

    async def _safe_parse_json(self, text: str):
        """鲁棒性处理：解析 AI 输出的 JSON"""
        if not text: return None
        try:
            # 尝试直接解析
            return json.loads(text)
        except json.JSONDecodeError:
            # 如果失败，尝试正则表达式提取
            match = re.search(r'(\[.*\]|\{.*\})', text, re.DOTALL)
            if match:
                try:
                    return json.loads(match.group(1))
                except:
                    return None
            return None

    async def parse_tasks(self, user_prompt: str):
        """模块一：NLP-Task-Parser (任务量化引擎)"""
        system_prompt = """你是 OptiU 系统的首席数值策划。你的任务是将用户的自然语言输入拆解为具体的“游戏任务”。
        1. 拆解：将复合句拆分为独立动作。
        2. 分类：映射到 [Cognition, Vitality, Charisma, Grit, Flow] 之一。
        3. 定级：难度 1-5，XP = 难度 * 10。
        输出格式：严格的 JSON 数组。
        示例：[{"task_name": "背单词", "category": "Cognition", "difficulty": 3, "exp_reward": 30, "suggested_duration_min": 30}]"""
        
        res_text = await self._call_qwen(system_prompt, user_prompt, json_mode=True)
        if res_text:
            return await self._safe_parse_json(res_text)
        
        # 兜底数据
        return [{
            "task_name": f"分析: {user_prompt}",
            "category": "Grit",
            "difficulty": 1,
            "exp_reward": 10,
            "suggested_duration_min": 15
        }]

    async def generate_skill_tree(self, goal: str):
        """模块二：Gen-Skill-Tree (职业路径生成器)"""
        system_prompt = "你是资深职业规划导师。请为用户目标设计三阶段学习路径，输出包含 phase_name 和 nodes (name, type) 的 JSON。"
        res_text = await self._call_qwen(system_prompt, goal, json_mode=True)
        return await self._safe_parse_json(res_text)

    async def analyze_behavior(self, history_data: dict):
        """模块三：Analysis-Core (情绪与行为归因分析)"""
        system_prompt = "你是数据驱动的心理咨询师。分析用户数据关联性，输出 JSON: {insight: string, action: string}。"
        res_text = await self._call_qwen(system_prompt, json.dumps(history_data), json_mode=True)
        return await self._safe_parse_json(res_text)

    async def generate_star_resume(self, logs: list):
        """模块四：Gen-Resume (行为日志转简历)"""
        system_prompt = "你是世界500强企业HR。使用 STAR 法则将日志改写为专业的项目经历描述。"
        return await self._call_qwen(system_prompt, json.dumps(logs))

llm_service = LLMService()
