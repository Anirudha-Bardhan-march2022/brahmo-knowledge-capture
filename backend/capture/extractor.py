import os
import json

from dotenv import load_dotenv
from openai import OpenAI

from backend.prompts.extraction_prompt import (
    EXTRACTION_SYSTEM_PROMPT,
    EXTRACTION_USER_TEMPLATE
)

load_dotenv()

client = OpenAI(
    api_key=os.getenv("OPENAI_KEY")
)

def extract_candidates(
    transcript: str,
    patient_name: str,
    patient_context: list
):

    user_prompt = EXTRACTION_USER_TEMPLATE.format(
        transcript=transcript,
        patient_name=patient_name,
        existing_nodes_json=json.dumps(
            patient_context,
            indent=2
        )
    )

    response = client.chat.completions.create(
        model="gpt-4o-mini",
        temperature=0.1,
        messages=[
            {
                "role": "system",
                "content": EXTRACTION_SYSTEM_PROMPT
            },
            {
                "role": "user",
                "content": user_prompt
            }
        ]
    )

    content = response.choices[0].message.content

    return json.loads(content)