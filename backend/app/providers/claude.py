import anthropic

from app.config import settings
from app.providers._prompt import SYSTEM_PROMPT, build_user_message, extract_json
from app.providers.base import LLMProvider
from app.schemas import GeneratedTicket


class ClaudeProvider(LLMProvider):
    def __init__(self) -> None:
        self._client = anthropic.Anthropic(api_key=settings.llm_api_key)

    async def generate_ticket(
        self,
        raw_input: str,
        issue_type: str,
        context: str | None,
    ) -> GeneratedTicket:
        message = self._client.messages.create(
            model=settings.llm_model,
            max_tokens=2048,
            system=SYSTEM_PROMPT,
            messages=[
                {"role": "user", "content": build_user_message(raw_input, issue_type, context)}
            ],
        )
        data = extract_json(message.content[0].text)
        return GeneratedTicket(**data)
