import os
from anthropic import AsyncAnthropic

_client = AsyncAnthropic(
    api_key=os.getenv("ANTHROPIC_API_KEY", ""),
    timeout=300.0,  # 5-min hard timeout
)

SYSTEM_PROMPT = (
    "You are Agent.exe, an AI that controls a computer via screenshots. "
    "Reason step-by-step before each action. "
    "NEVER execute sudo commands, delete files with rm -rf, "
    "or enter financial/personal data into forms. "
    "Use the computer tool to specify exactly one action per turn."
)

COMPUTER_TOOL = {
    "type": "computer_20241022",
    "name": "computer",
    "display_width_px": 1280,
    "display_height_px": 800,
    "display_number": 1,
}


async def get_next_action(
    screenshot_b64: str,
    prompt: str,
    history: list[dict],
) -> dict:
    messages = history + [
        {
            "role": "user",
            "content": [
                {
                    "type": "image",
                    "source": {
                        "type": "base64",
                        "media_type": "image/png",
                        "data": screenshot_b64,
                    },
                },
                {"type": "text", "text": f"Current task: {prompt}\nWhat is the next action?"},
            ],
        }
    ]
    response = await _client.beta.messages.create(
        model="claude-3-5-sonnet-20241022",
        max_tokens=1024,
        system=[
            {
                "type": "text",
                "text": SYSTEM_PROMPT,
                "cache_control": {"type": "ephemeral"},  # prompt caching
            }
        ],
        tools=[COMPUTER_TOOL],
        messages=messages,
        betas=["computer-use-2024-10-22"],
    )
    return _parse(response)


def _parse(response) -> dict:
    reasoning = next((b.text for b in response.content if b.type == "text"), "")
    for block in response.content:
        if block.type == "tool_use" and block.name == "computer":
            inp = block.input
            act = inp.get("action", "")
            if act == "left_click":
                return {"action": "click", "coords": inp.get("coordinate"), "reasoning": reasoning}
            if act == "type":
                return {"action": "type", "text": inp.get("text"), "reasoning": reasoning}
            if act in ("scroll", "right_click", "middle_click"):
                return {"action": "scroll", "coords": inp.get("coordinate"), "reasoning": reasoning}
            if act == "key":
                return {"action": "key", "text": inp.get("key"), "reasoning": reasoning}
    return {"action": "done", "reasoning": reasoning}
