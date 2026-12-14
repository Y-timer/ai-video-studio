from datetime import datetime
from uuid import UUID

from pydantic import BaseModel, ConfigDict, Field

class ProjectCreate(BaseModel):
  title: str = Field(min_length=1, max_length=200)
  topic: str = Field(min_length=1)
  style: str = Field(min_length=1, max_length=50)
  duration: int = Field(gt=0, description="目标时长，单位：秒")
  
class ProjectRead(BaseModel):
  model_config = ConfigDict(from_attributes=True)
  
  id: UUID
  title: str
  topic: str
  style: str
  duration: int 
  status: str
  created_at: datetime