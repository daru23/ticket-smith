from app.config import settings
from app.providers.base import LLMProvider
from app.schemas import GeneratedTicket


def get_provider() -> LLMProvider:
    """Factory: return the configured LLM provider. Add new providers here."""
    provider_name = settings.llm_provider.lower()

    if provider_name == "claude":
        from app.providers.claude import ClaudeProvider
        return ClaudeProvider()

    if provider_name == "openai":
        from app.providers.openai import OpenAIProvider
        return OpenAIProvider()

    # Future providers — add new elif blocks here and create the matching
    # file in app/providers/<name>.py implementing LLMProvider.
    # if provider_name == "ollama":
    #     from app.providers.ollama import OllamaProvider
    #     return OllamaProvider()

    raise ValueError(f"Unknown LLM provider: '{provider_name}'. Set LLM_PROVIDER in .env.")


async def generate_ticket(
    raw_input: str,
    issue_type: str,
    context: str | None,
) -> GeneratedTicket:
    provider = get_provider()
    return await provider.generate_ticket(raw_input, issue_type, context)
