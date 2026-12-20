from app.agents.state import ScriptState

MAX_RETRIES = 2

def reviewer_node(state: ScriptState) -> dict:
  """ 程序化审核：不调用大模型，纯规则检查保证稳定  """
  script = state.get("script") or {}
  scenes = script.get("scenes", [])
  issues = []

  if not (4 <= len(scenes) <=8 ):
    issues.append(f"场景数量{len(scenes)}不在4-8之间")
  if abs(sum(s.get("duration", 0) for s in scenes) - state["duration"]) > 5:
    issues.append("场景时长总和不等于目标时长")
  if any(not s.get("narration", "").strip() for s in scenes):
    issues.append("有场景缺少 narration")
  if any(not s.get("visual_description", "").strip() for s in scenes):
    issues.append("有场景缺少 visual_description")
  if [s.get("scene_index") for s in scenes] != list(range(1, len(scenes) + 1)):
    issues.append("scene_index 不连续")

  ok = len(issues) == 0
  retry_count = state.get("retry_count",0) + 1

  result = {
    "review_ok": ok,
    "review_feedback": "通过" if ok else";".join(issues),
    "retry_count": retry_count
  }

  if not ok and retry_count >= MAX_RETRIES:
    result["error"] = f"剧本审核未通过（已重试{retry_count}次）: {result['review_feedback']}"
  return result


def route_after_review(state: ScriptState)-> str:
  """条件边的路由函数：只读state，返回下一步的标签"""
  if state.get("review_ok"):
    return "pass"
  if state.get("retry_count", 0) < MAX_RETRIES:
    return "retry"
  return "give_up"
