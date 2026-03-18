from openai import OpenAI

from app.config import settings
from app.providers._prompt import SYSTEM_PROMPT, build_user_message, extract_json
from app.providers.base import LLMProvider
from app.schemas import GeneratedTicket


class OpenAIProvider(LLMProvider):
    def __init__(self) -> None:
        # base_url is optional — leave it empty for the default OpenAI API.
        # Set LLM_BASE_URL in .env to point at Azure OpenAI, Ollama, or any
        # other OpenAI-compatible endpoint.
        self._client = OpenAI(
            api_key=settings.llm_api_key,
            base_url=settings.llm_base_url or None,
        )

    async def generate_ticket(
        self,
        raw_input: str,
        issue_type: str,
        context: str | None,
    ) -> GeneratedTicket:
        response = self._client.chat.completions.create(
            model=settings.llm_model,
            max_tokens=2048,
            # Ask the model to return JSON directly when the API supports it.
            response_format={"type": "json_object"},
            messages=[
                {"role": "system", "content": SYSTEM_PROMPT},
                {"role": "user", "content": build_user_message(raw_input, issue_type, context)},
            ],
        )
        raw_text = response.choices[0].message.content or ""
        data = extract_json(raw_text)
        return GeneratedTicket(**data)
