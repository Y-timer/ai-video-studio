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
from app.agents.state import ScriptState


def build_script_graph():
    # StateGraph 的泛型参数告诉 LangGraph：所有节点读写的共享 state 是 ScriptState。
    builder = StateGraph(ScriptState)

    # 注册一个节点：第一个参数是节点名（自定义，供 add_edge 引用），
    # 第二个参数是节点函数本身（上一步写的 async def script_writer_node）。
    builder.add_node("script_writer", script_writer_node)

    # START / END 是 LangGraph 的两个特殊标记，不是普通节点。
    # 这条边规定：图的起点 -> 第一个执行的是 script_writer。
    builder.add_edge(START, "script_writer")
    # 这条边规定：script_writer 执行完 -> 流程结束。
    builder.add_edge("script_writer", END)

    # compile() 把“图纸”变成可执行对象：之后可以 `await script_graph.ainvoke(...)`。
    # 未 compile 的 builder 只是图纸，不能直接运行。
    return builder.compile()


# 模块加载时编译一次，之后所有请求复用同一个 script_graph 对象。
script_graph = build_script_graph()
