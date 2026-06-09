import os

from dotenv import load_dotenv
from supabase import create_client

load_dotenv()

supabase = create_client(
    os.getenv("SUPABASE_URL"),
    os.getenv("SUPABASE_KEY")
)

response = supabase.rpc(
    "match_knowledge_nodes",
    {
        "query_embedding": [0.0] * 1536,
        "match_threshold": 0.70,
        "match_count": 5,
        "p_org_id": "SUPRA"
    }
).execute()

print(response.data)