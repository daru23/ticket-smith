from abc import ABC, abstractmethod

from app.schemas import GeneratedTicket


class LLMProvider(ABC):
    """Abstract base for LLM providers. Add new providers by subclassing this."""

    @abstractmethod
    async def generate_ticket(
        self,
        raw_input: str,
        issue_type: str,
        context: str | None,
    ) -> GeneratedTicket:
        """Send a prompt to the LLM and return a structured ticket."""
        ...
