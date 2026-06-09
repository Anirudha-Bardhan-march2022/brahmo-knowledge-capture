# scripts/generate_embeddings.py

# ---- Commented ----
# verifying start
from dotenv import load_dotenv
import os

load_dotenv()

#print("SUPABASE_URL = ", os.getenv("SUPABASE_URL"))
#print("SUPABASE_KEY = ", os.getenv("SUPABASE_KEY"))
#print("OPENAI_KEY = ", os.getenv("OPENAI_KEY"))
# verifying end

import os
import json
from supabase import create_client

# Option 1: OpenAI embeddings (cheapest)
# pip install openai
from openai import OpenAI

SUPABASE_URL = os.getenv("SUPABASE_URL")
SUPABASE_KEY = os.getenv("SUPABASE_KEY")  # Use service_role key for this script
OPENAI_KEY = os.getenv("OPENAI_KEY")
# OPENAI_KEY = os.getenv("LLM_API_KEY")

supabase = create_client(SUPABASE_URL, SUPABASE_KEY)
openai_client = OpenAI(api_key=OPENAI_KEY)

def generate_embedding(text: str) -> list[float]:
    response = openai_client.embeddings.create(
        model="text-embedding-3-small",
        input=text
    )
    return response.data[0].embedding

# Fetch all nodes without embeddings
nodes = supabase.table("knowledge_nodes").select("id, title, content").execute()

for node in nodes.data:
    text = f"{node['title']}: {node['content']}"
    embedding = generate_embedding(text)
    
    supabase.table("knowledge_nodes").update({
        "embedding": embedding
    }).eq("id", node["id"]).execute()
    
    print(f"Embedded: {node['id']} — {node['title'][:50]}")

print(f"\nDone! {len(nodes.data)} nodes embedded.")
