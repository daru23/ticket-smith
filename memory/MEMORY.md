# Ticket Smith — Project Memory

## What this project is
A local-first MVP web app that turns rough task ideas into structured Jira ticket drafts using an LLM (Claude by default).

## Stack
- **Frontend**: React 18 + Vite + TypeScript + Tailwind CSS (port 5173 in dev)
- **Backend**: FastAPI + Python 3.12 + SQLAlchemy + SQLite (port 8000)
- **LLM**: Anthropic Claude (`claude-sonnet-4-6`) via provider abstraction
- **Docker**: `docker-compose.yml` (prod), `docker-compose.dev.yml` (backend only)

## Key file locations
- Backend entry: `backend/app/main.py`
- LLM provider abstraction: `backend/app/providers/base.py`
- Claude provider: `backend/app/providers/claude.py`
- Provider factory: `backend/app/services/ticket_service.py`
- Pydantic schemas: `backend/app/schemas.py`
- ORM models: `backend/app/models.py`
- API client (frontend): `frontend/src/api/client.ts`
- TypeScript types: `frontend/src/types/ticket.ts`
- Generator page: `frontend/src/pages/GeneratorPage.tsx`
- Draft history page: `frontend/src/pages/HistoryPage.tsx`

## Architecture decisions
- Provider abstraction: subclass `LLMProvider` in `providers/`, register in `ticket_service.py`
- SQLite DB file created at startup via `Base.metadata.create_all()`
- Vite dev proxy: `/api` → `http://localhost:8000`
- Draft state navigated via React Router `location.state`
- Ticket JSON stored as a JSON string column in SQLite

## Config
- Backend config via `.env` (copy from `.env.example`)
- `LLM_PROVIDER`, `LLM_API_KEY`, `LLM_MODEL`, `LLM_BASE_URL`, `DATABASE_URL`
