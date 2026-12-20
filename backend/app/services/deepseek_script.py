import json

from langchain_core.messages import HumanMessage, SystemMessage
from langchain_deepseek import ChatDeepSeek

from app.core.config import settings
from app.schemas.script import ScriptDraft

# 使用用户之前学过的 LangChain ChatDeepSeek，模型名、Key、Base URL 都从 .env 读取。
model = ChatDeepSeek(
    model=settings.deepseek_model,
    api_key=settings.deepseek_api_key,
    base_url=settings.deepseek_base_url,
    temperature=0.7,
)

SYSTEM_PROMPT = """你是一个专业的短视频编剧。
根据用户提供的主题、风格和总时长，生成分镜脚本。
只返回 JSON，不要任何 Markdown 代码块，格式必须是：
{
  "scenes": [
    {
      "scene_index": 1,
      "narration": "该场景的旁白文案",
      "visual_description": "该场景的画面描述",
      "duration": 15
    }
  ]
}
要求：场景数量 4-8 个，所有场景 duration 加起来必须等于总时长。"""


def _extract_json(text: str) -> str:
    """清理模型偶尔带上的 Markdown 代码块，再截取最外层 JSON 对象。"""
    text = text.strip()
    if text.startswith("```"):
        # 去掉第一行的 ```json 和最后一行 ```
        text = text.split("\n", 1)[1] if "\n" in text else ""
        if text.rstrip().endswith("```"):
            text = text.rstrip()[:-3]
    start = text.find("{")
    end = text.rfind("}")
    if start != -1 and end != -1 and end > start:
        text = text[start : end + 1]
    return text.strip()


async def generate_script(topic: str, style: str, duration: int) -> ScriptDraft:
    response = await model.ainvoke(
        [
            SystemMessage(content=SYSTEM_PROMPT),
            HumanMessage(
                content=f"主题：{topic}\n风格：{style}\n总时长：{duration} 秒"
            ),
        ]
    )

    content = response.content
    # LangChain 的 content 正常情况下是字符串；个别版本可能是 content blocks 列表。
    if not isinstance(content, str):
        content = "".join(
            block.get("text", "") if isinstance(block, dict) else str(block)
            for block in content
        )

    data = json.loads(_extract_json(content))
    return ScriptDraft.model_validate(data)

async def call_llm_json(SYSTEM_PROMPT: str, user_prompt: str) -> dict:
    response = await model.ainvoke([
        SystemMessage(content=SYSTEM_PROMPT),
        HumanMessage(content=user_prompt),
    ])
    content = response.content
    if not isinstance(content, str):
        content = "".join(b.get("text", "") if isinstance(b, dict) else str(b) for b in content)
    return json.loads(_extract_json(content))
