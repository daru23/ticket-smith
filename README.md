# Ticket Smith

A local-first web app that turns rough task ideas into structured Jira ticket drafts using Claude.

## Quick start (development)

### 1. Backend

```bash
cd backend
python -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt

cp .env.example .env
# Edit .env and add your LLM_API_KEY

uvicorn app.main:app --reload
# → http://localhost:8000
# → http://localhost:8000/docs  (interactive API docs)
```

### 2. Frontend

```bash
cd frontend
npm install
npm run dev
# → http://localhost:5173
```

The Vite dev server proxies `/api` to `http://localhost:8000` automatically.

---

## Run with Docker Compose

```bash
# Production-like (both services containerised)
cp backend/.env.example backend/.env
# Edit backend/.env with your API key

docker compose up --build
# Frontend → http://localhost:3000
# Backend  → http://localhost:8000
```

For backend-only Docker with local frontend HMR:

```bash
docker compose -f docker-compose.dev.yml up --build
# Then in a separate terminal: cd frontend && npm run dev
```

---

## Switching LLM providers

Edit `backend/.env`:

```env
LLM_PROVIDER=claude        # current default
LLM_API_KEY=sk-ant-...
LLM_MODEL=claude-sonnet-4-6
```

To add a new provider, create `backend/app/providers/<name>.py` implementing `LLMProvider`, then register it in `backend/app/services/ticket_service.py`.

---

## Project structure

```
ticket-smith/
├── backend/
│   ├── app/
│   │   ├── main.py           # FastAPI app + CORS + router registration
│   │   ├── config.py         # Settings from .env (pydantic-settings)
│   │   ├── database.py       # SQLite engine + session factory
│   │   ├── models.py         # SQLAlchemy ORM models
│   │   ├── schemas.py        # Pydantic request/response schemas
│   │   ├── routers/
│   │   │   ├── tickets.py    # POST /api/tickets/generate
│   │   │   └── drafts.py     # CRUD /api/drafts
│   │   ├── providers/
│   │   │   ├── base.py       # Abstract LLMProvider
│   │   │   └── claude.py     # Anthropic Claude implementation
│   │   └── services/
│   │       └── ticket_service.py  # Provider factory + orchestration
│   ├── requirements.txt
│   ├── Dockerfile
│   └── .env.example
├── frontend/
│   ├── src/
│   │   ├── api/client.ts     # Typed fetch wrappers for all API calls
│   │   ├── types/ticket.ts   # Shared TypeScript types
│   │   ├── hooks/
│   │   │   └── useTicketGenerator.ts
│   │   ├── components/
│   │   │   ├── TicketForm.tsx     # Input form
│   │   │   ├── TicketOutput.tsx   # Editable output panel
│   │   │   └── DraftHistory.tsx   # Draft list
│   │   ├── pages/
│   │   │   ├── GeneratorPage.tsx
│   │   │   └── HistoryPage.tsx
│   │   └── App.tsx           # Router + layout
│   ├── vite.config.ts
│   ├── tailwind.config.js
│   └── Dockerfile
├── docker-compose.yml
├── docker-compose.dev.yml
└── .gitignore
```
