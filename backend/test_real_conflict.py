import os

from dotenv import load_dotenv
from supabase import create_client
from openai import OpenAI

load_dotenv()

supabase = create_client(
    os.getenv("SUPABASE_URL"),
    os.getenv("SUPABASE_KEY")
)

client = OpenAI(
    api_key=os.getenv("OPENAI_KEY")
)

candidate_text = """
Ramaiah cannot receive Ibuprofen due to cardiac stent and antiplatelet therapy.
"""

embedding_response = client.embeddings.create(
    model="text-embedding-3-small",
    input=candidate_text
)

embedding = embedding_response.data[0].embedding

response = supabase.rpc(
    "match_knowledge_nodes",
    {
        "query_embedding": embedding,
        "match_threshold": 0.70,
        "match_count": 5,
        "p_org_id": "supra"
    }
).execute()

print(response.data)