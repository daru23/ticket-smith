from datetime import datetime
from typing import Optional

from pydantic import BaseModel, Field


# --- LLM output shape ---

class SuggestedFields(BaseModel):
    issue_type: str = ""
    priority: str = ""
    labels: list[str] = []
    components: list[str] = []


class GeneratedTicket(BaseModel):
    title: str
    summary: str
    description: str
    acceptance_criteria: list[str]
    subtasks: list[str] = []
    suggested_fields: SuggestedFields
    assumptions: list[str] = []


# --- API request/response shapes ---

class GenerateRequest(BaseModel):
    raw_input: str = Field(..., min_length=5, max_length=5000)
    issue_type: str = Field(..., min_length=1, max_length=50)
    context: Optional[str] = Field(None, max_length=2000)


class GenerateResponse(BaseModel):
    ticket: GeneratedTicket


class DraftCreate(BaseModel):
    raw_input: str
    issue_type: str
    context: Optional[str] = None
    ticket: GeneratedTicket


class DraftUpdate(BaseModel):
    ticket: GeneratedTicket


class DraftResponse(BaseModel):
    id: int
    title: str
    raw_input: str
    issue_type: str
    context: Optional[str]
    ticket: GeneratedTicket
    created_at: datetime
    updated_at: datetime

    class Config:
        from_attributes = True
