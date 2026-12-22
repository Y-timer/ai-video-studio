"""
构建并编译“剧本生成”的 LangGraph 工作流。

这是 LangGraph 的核心四步，先记概念：
1. `StateGraph(ScriptState)`：创建一张以 ScriptState 为共享状态的“图纸”。
2. `add_node("名字", 函数)`：往图纸上放一个节点（节点就是一个普通函数）。
3. `add_edge(A, B)`：画一条有向边，规定 A 做完之后去 B。
4. `compile()`：把图纸变成真正可以执行的对象（CompiledStateGraph）。

和 LangChain 的 `prompt | model | parser` 对比：
- LangChain 的 chain 是一条线，数据顺着链往下流；
- LangGraph 的图是显式的：节点和边都写出来，数据放进共享 state；
  以后还能在图上加条件分支、循环（比如“审核不通过就回退重写”）。
"""
from langgraph.graph import END, START, StateGraph

from app.agents.nodes.script_writer import script_writer_node
from app.agents.nodes.planner import planner_node
from app.agents.nodes.storyboard import storyboard_node
from app.agents.nodes.reviewer import reviewer_node, route_after_review
from app.agents.state import ScriptState
from app.agents.nodes.human_review import human_review_node

def route_after_human_review(state: ScriptState) -> str:
  return "approved" if state.get("human_approved") else "retry"

def build_script_graph(checkpointer=None):
    builder = StateGraph(ScriptState)

    builder.add_node("planner", planner_node)
    builder.add_node("script_writer", script_writer_node)
    builder.add_node("storyboard", storyboard_node)
    builder.add_node("reviewer", reviewer_node)
    builder.add_node("human_review", human_review_node)


    builder.add_edge(START, "planner")
    builder.add_edge("planner", "script_writer")
    builder.add_edge("script_writer", "storyboard")
    builder.add_edge("storyboard", "reviewer")


    builder.add_conditional_edges(
      "reviewer",
      route_after_review,
      {"pass": "human_review", "retry": "planner", "give_up": END}
    )

    # 人工审核之后:通过 -> END; 驳回->回到planner重新生成
    builder.add_conditional_edges(
      "human_review",
      route_after_human_review,
      {"approved": END, "retry": "planner"}

    )

    return builder.compile(checkpointer=checkpointer)


# 模块加载时编译一次，之后所有请求复用同一个 script_graph 对象。
script_graph = build_script_graph()
