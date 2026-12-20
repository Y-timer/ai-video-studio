from app.agents.state import ScriptState
from app.schemas.script import ScriptDraft
from app.services.deepseek_script import call_llm_json

STORYBOARD_PROMPT = """
你是一个分镜师。
根据镜头提纲和每个镜头的旁白，为每个镜头写 visual_description 画面描述。
只返回 JSON：{"scenes":[{"scene_index":1,"narration":"旁白","visual_description":"画面描述","duration":15}]}
"""

async def storyboard_node(state: ScriptState)->dict:
  data = await call_llm_json(
    STORYBOARD_PROMPT,
    f"提纲：{state['outline']}\n旁白：{state['script_lines']}",
  )
  script = ScriptDraft.model_validate(data)
  return {"script": script.model_dump()}