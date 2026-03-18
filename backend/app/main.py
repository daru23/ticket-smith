from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.config import settings
from app.database import Base, engine
from app.routers import drafts, tickets

# Create DB tables on startup
Base.metadata.create_all(bind=engine)

app = FastAPI(
    title="Ticket Smith API",
    description="Generate structured Jira tickets from rough task ideas.",
    version="0.1.0",
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.cors_origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(tickets.router, prefix="/api")
app.include_router(drafts.router, prefix="/api")


@app.get("/health")
def health():
    return {"status": "ok"}
