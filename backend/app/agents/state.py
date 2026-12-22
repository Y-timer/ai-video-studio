"""
LangGraph 的共享状态（State）定义。

先对比你熟悉的 LangChain：
- LangChain 的 chain，例如 `prompt | model | parser`，通常是“一条线”：
  上一步的输出直接作为下一步的输入。
- LangGraph 的 StateGraph 多了一个“共享黑板” State：
  所有节点都读取这块黑板上的数据，并只把自己要更新的字段写回黑板上。
  框架（LangGraph）负责把这些更新合并起来，传给下一个节点。

`ScriptState` 就是这块“共享黑板”的字段格式：
- 调用 `script_graph.ainvoke({...})` 时，先放入 topic / style / duration 三个输入；
- script_writer 节点会把生成的 script 写回 state；
- 整个流程结束后，`ainvoke` 返回的 state 里就多了 `script` 字段。
"""
from typing import Any, TypedDict


class ScriptState(TypedDict, total=False):
    """剧本生成工作流的共享状态。

    `TypedDict` 只是给普通 dict 做类型提示（运行的时候还是 dict）。
    `total=False` 表示所有字段都是可选的：因为节点每次只返回它修改的那部分，
    不需要把整个 state 重写一遍。
    """

    # ---- 输入字段：调用 script_graph.ainvoke(...) 时传进来 ----
    topic: str  # 视频主题
    style: str  # 视频风格
    duration: int  # 目标时长（秒）

    # ---- 中间字段：节点之间通过 state 传话 ----
    outline: list[dict[str, Any]]  # planner 节点产出
    script_lines: list[dict[str, Any]]  # script_writer 节点产出

    # ---- 最终输出：storyboard 节点产出 ----
    script: dict[str, Any]  # ScriptDraft.model_dump() 的结果
    error: str  # 预留给以后：节点失败时可以把错误信息写到这里

    # 审核相关
    review_ok: bool
    review_feedback: str
    retry_count: int

    # 打断进行人工审核
    human_approved: bool
    human_feedback: str
