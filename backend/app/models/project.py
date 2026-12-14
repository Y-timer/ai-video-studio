import uuid
from datetime import datetime, timezone

from sqlalchemy import Integer, String, DateTime, Text, Uuid
from sqlalchemy.orm import Mapped, mapped_column
from app.database import Base

class Project(Base):
  __tablename__ = "projects"

  id: Mapped[uuid.UUID] = mapped_column(
    Uuid, primary_key=True, default=uuid.uuid4
  )
  title: Mapped[str] = mapped_column(String(200), nullable=False)
  topic: Mapped[str] = mapped_column(Text, nullable=False)
  style: Mapped[str] = mapped_column(String(50), nullable=False)
  duration: Mapped[int] = mapped_column(Integer, nullable=False)
  status: Mapped[str] = mapped_column(
    String(20), default="draft", nullable=False
  )
  created_at: Mapped[datetime] = mapped_column(
    DateTime(timezone=True), 
    default=lambda: datetime.now(timezone.utc),
    nullable=False
  )

