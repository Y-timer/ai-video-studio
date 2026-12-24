import uuid
from datetime import datetime, timezone

from sqlalchemy import DateTime, ForeignKey, String, Text, Uuid
from sqlalchemy.orm import Mapped, mapped_column

from app.database import Base

class WorkflowRun(Base):
  __tablename__ = "workflow_runs"

  id: Mapped[uuid.UUID] = mapped_column(Uuid, primary_key=True, default=uuid.uuid4)
  project_id: Mapped[uuid.UUID] = mapped_column(Uuid, ForeignKey("projects.id", ondelete="CASCADE"), index=True)
  thread_id: Mapped[str] = mapped_column(String(100), unique=True, index=True, nullable=False)
  status: Mapped[str] = mapped_column(String(30), default="pending", nullable=False)
  current_step: Mapped[str | None] = mapped_column(String(50), nullable=True)
  error_message: Mapped[str | None] = mapped_column(Text, nullable=True)
  created_at: Mapped[datetime] = mapped_column(
    DateTime(timezone=True),
    default=lambda: datetime.now(timezone.utc),
    nullable=False,
  )
