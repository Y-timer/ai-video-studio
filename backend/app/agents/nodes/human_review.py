from langgraph.types import interrupt

from app.agents.state import ScriptState

def human_review_node(state: ScriptState) -> dict:
  """人工审核节点：执行到这里会用interrupt暂停并等待用户确认"""
  decision = interrupt({
    "type": "script_review",
    "message": "请审核剧本：approved=true 通过，approved=false 退回重写",
    "script": state.get("script", {}),
  })

  if isinstance(decision, dict):
    approved = bool(decision.get("approved"))
    feedback = str(decision.get("feedback", ""))
  else:
    approved = bool(decision)
    feedback = ""

  return {
    "human_approved": approved,
    "human_feedback": feedback or ("人工审核通过" if approved else "人工审核驳回" )
  }
