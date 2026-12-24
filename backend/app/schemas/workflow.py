from datetime import datetime
from uuid import UUID
from pydantic import BaseModel, ConfigDict

class WorkflowRunRead(BaseModel):
  model_config = ConfigDict(from_attributes=True)
  id: UUID
  project_id: UUID
  thread_id: str
  status: str
  current_step: str | None
  error_message: str | None
  created_at: datetime
