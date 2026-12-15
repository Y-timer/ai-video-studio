from uuid import UUID
from pydantic import BaseModel, ConfigDict, Field

class SceneDraft(BaseModel):
  scene_index: int = Field(ge=1)
  narration: str = Field(min_length=1)
  visual_description: str = Field(min_length=1)
  duration: int = Field(gt=0)
  
class ScriptDraft(BaseModel):
  scenes: list[SceneDraft]
  
class SceneRead(BaseModel):
  model_config = ConfigDict(from_attributes=True)
  
  id: UUID
  project_id: UUID
  scene_index: int
  narration: str
  visual_description: str
  duration: int
  status: str
