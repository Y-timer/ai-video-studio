"""
script_writer 节点：调用 LangChain 的 ChatDeepSeek 生成分镜脚本。
"""
from app.agents.state import ScriptState
from app.services.deepseek_script import call_llm_json
from app.schemas.script import NarrationDraft

SCRIPT_WRITER_PROMPT = """
你是一个视频编剧。
根据下面的镜头提纲，为每个镜头写一句口播旁白 narration。
只返回 JSON（不要 Markdown）：
{"lines":[{"scene_index":1,"narration":"旁白文案"}]}
"""


# LangGraph 节点：读取完整 state，返回只包含要更新字段的 dict。
async def script_writer_node(state: ScriptState) -> dict:
  data = await call_llm_json(
    SCRIPT_WRITER_PROMPT,
    f"主题：{state['topic']}\n风格：{state['style']}\n提纲:{state['outline']}"
  )
  draft = NarrationDraft.model_validate(data)
  return {"script_lines": [l.model_dump() for l in draft.lines]}
