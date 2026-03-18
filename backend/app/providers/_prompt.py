"""
Shared prompt helpers used by all providers.
Keeping the system prompt and message builder in one place means every
provider produces identical output regardless of which LLM is called.
"""

import json
import re

SYSTEM_PROMPT = """\
You are an expert software project manager. Your job is to turn rough task ideas \
into structured, actionable Jira tickets.

Always respond with a single valid JSON object — no markdown, no extra text.
The JSON must match this exact shape:
{
  "title": "short, imperative sentence (max 80 chars)",
  "summary": "one paragraph explaining the task and its business value",
  "description": "detailed markdown description with context and technical notes",
  "acceptance_criteria": ["criterion 1", "criterion 2"],
  "subtasks": ["subtask 1", "subtask 2"],
  "suggested_fields": {
    "issue_type": "Story | Bug | Task | Epic | Subtask",
    "priority": "Highest | High | Medium | Low | Lowest",
    "labels": ["label1", "label2"],
    "components": ["component1"]
  },
  "assumptions": ["assumption 1"]
}
Keep the output professional, concise, and actionable.
"""


def build_user_message(raw_input: str, issue_type: str, context: str | None) -> str:
    parts = [f"Issue type: {issue_type}", f"Task idea: {raw_input}"]
    if context:
        parts.append(f"Additional context: {context}")
    return "\n".join(parts)


def extract_json(text: str) -> dict:
    """Extract JSON from an LLM response, handling accidental extra text."""
    try:
        return json.loads(text)
    except json.JSONDecodeError:
        pass
    match = re.search(r"\{.*\}", text, re.DOTALL)
    if match:
        return json.loads(match.group())
    raise ValueError(f"Could not parse JSON from LLM response: {text[:200]}")
