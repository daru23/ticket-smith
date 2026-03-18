import json

from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from app.database import get_db
from app.models import Draft
from app.schemas import DraftCreate, DraftResponse, DraftUpdate, GeneratedTicket

router = APIRouter(prefix="/drafts", tags=["drafts"])


def _to_response(draft: Draft) -> DraftResponse:
    return DraftResponse(
        id=draft.id,
        title=draft.title,
        raw_input=draft.raw_input,
        issue_type=draft.issue_type,
        context=draft.context,
        ticket=GeneratedTicket(**draft.get_ticket()),
        created_at=draft.created_at,
        updated_at=draft.updated_at,
    )


@router.get("", response_model=list[DraftResponse])
def list_drafts(db: Session = Depends(get_db)):
    """Return all drafts, newest first."""
    drafts = db.query(Draft).order_by(Draft.created_at.desc()).all()
    return [_to_response(d) for d in drafts]


@router.get("/{draft_id}", response_model=DraftResponse)
def get_draft(draft_id: int, db: Session = Depends(get_db)):
    draft = db.query(Draft).filter(Draft.id == draft_id).first()
    if not draft:
        raise HTTPException(status_code=404, detail="Draft not found")
    return _to_response(draft)


@router.post("", response_model=DraftResponse, status_code=201)
def create_draft(payload: DraftCreate, db: Session = Depends(get_db)):
    """Save a generated ticket as a draft."""
    draft = Draft(
        title=payload.ticket.title,
        raw_input=payload.raw_input,
        issue_type=payload.issue_type,
        context=payload.context,
    )
    draft.set_ticket(payload.ticket.model_dump())
    db.add(draft)
    db.commit()
    db.refresh(draft)
    return _to_response(draft)


@router.put("/{draft_id}", response_model=DraftResponse)
def update_draft(draft_id: int, payload: DraftUpdate, db: Session = Depends(get_db)):
    """Update the ticket content of an existing draft."""
    draft = db.query(Draft).filter(Draft.id == draft_id).first()
    if not draft:
        raise HTTPException(status_code=404, detail="Draft not found")
    draft.title = payload.ticket.title
    draft.set_ticket(payload.ticket.model_dump())
    db.commit()
    db.refresh(draft)
    return _to_response(draft)


@router.delete("/{draft_id}", status_code=204)
def delete_draft(draft_id: int, db: Session = Depends(get_db)):
    draft = db.query(Draft).filter(Draft.id == draft_id).first()
    if not draft:
        raise HTTPException(status_code=404, detail="Draft not found")
    db.delete(draft)
    db.commit()
