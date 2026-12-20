from app.agents.state import ScriptState
from app.services.deepseek_script import call_llm_json
from app.schemas.script import OutlineDraft

PLANNER_PROMPT = """
你是一个视频策划。
根据主题、风格和总时长，把视频拆分成4-8个镜头提纲。
只返回JSON(不要Markdown)格式：
{"scenes":[{"scene_index":1,"summary":"这一镜讲什么","duration":15}]}
所有 duration 加起来必须等于总时长。
"""

async def planner_node(state: ScriptState)-> dict:
  data = await call_llm_json(
    PLANNER_PROMPT,
    f"主题：{state['topic']}\n风格：{state['style']}\n总时长：{state['duration']}秒"
  )
  plan = OutlineDraft.model_validate(data)
  # 节点只返回要更新的那个字段 outline，不return整个state
  return { "outline": [s.model_dump() for s in plan.scenes] }
