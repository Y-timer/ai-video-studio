"""
script_writer 节点：调用 LangChain 的 ChatDeepSeek 生成分镜脚本。

LangGraph 的“节点（node）”就是一个普通函数（可以是 async 函数）：
    输入：当前完整的 state（就是上一节定义的 ScriptState）
    输出：一个 dict，只写“这个节点要更新的 state 字段”

框架会自动把你返回的 dict 合并进共享 state，再交给下一个节点。

和 LangChain 的关系：
- 你在 Day 4 写的 `generate_script(...)`（内部用的是 LangChain 的 ChatDeepSeek）
  一行都没有改，只是被包成了 LangGraph 的一个节点。
- 可以理解成：LangChain 的模型调用是“零件”，LangGraph 的节点是“工位”，
  StateGraph 是“流水线图纸”。
"""
from app.agents.state import ScriptState
from app.services.deepseek_script import generate_script


async def script_writer_node(state: ScriptState) -> dict:
    # 从共享 state 里读取前面（或者调用方）放好的输入字段。
    script = await generate_script(
        state["topic"], state["style"], state["duration"]
    )

    # 只返回“要更新的字段”，不需要 return 整个 state。
    # LangGraph 会做类似 {**旧state, **返回值} 的合并。
    # model_dump() 把 Pydantic 的 ScriptDraft 转成普通 dict，方便序列化和保存。
    return {"script": script.model_dump()}
