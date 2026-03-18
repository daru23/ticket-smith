import json
from datetime import datetime

from sqlalchemy import Column, DateTime, Integer, String, Text

from app.database import Base


class Draft(Base):
    __tablename__ = "drafts"

    id = Column(Integer, primary_key=True, index=True)
    title = Column(String(255), nullable=False)
    raw_input = Column(Text, nullable=False)
    issue_type = Column(String(50), nullable=False)
    context = Column(Text, nullable=True)
    # Store the full generated ticket as JSON
    generated_ticket = Column(Text, nullable=False)
    created_at = Column(DateTime, default=datetime.utcnow, nullable=False)
    updated_at = Column(DateTime, default=datetime.utcnow, onupdate=datetime.utcnow, nullable=False)

    def get_ticket(self) -> dict:
        return json.loads(self.generated_ticket)

    def set_ticket(self, ticket: dict) -> None:
        self.generated_ticket = json.dumps(ticket)
