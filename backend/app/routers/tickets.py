from fastapi import APIRouter, HTTPException

from app.schemas import GenerateRequest, GenerateResponse
from app.services import ticket_service

router = APIRouter(prefix="/tickets", tags=["tickets"])


@router.post("/generate", response_model=GenerateResponse)
async def generate_ticket(payload: GenerateRequest):
    """Generate a structured Jira ticket from a rough task idea."""
    try:
        ticket = await ticket_service.generate_ticket(
            raw_input=payload.raw_input,
            issue_type=payload.issue_type,
            context=payload.context,
        )
        return GenerateResponse(ticket=ticket)
    except ValueError as e:
        raise HTTPException(status_code=422, detail=str(e))
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"LLM call failed: {str(e)}")
