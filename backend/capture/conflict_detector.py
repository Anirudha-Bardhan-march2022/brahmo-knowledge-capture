import os

from dotenv import load_dotenv
from openai import OpenAI
from supabase import create_client

load_dotenv()

# Supabase client
supabase = create_client(
    os.getenv("SUPABASE_URL"),
    os.getenv("SUPABASE_KEY")
)

# OpenAI client
client = OpenAI(
    api_key=os.getenv("OPENAI_KEY")
)


def classify_similarity(similarity: float) -> str:
    """
    Convert similarity score into conflict classification.
    """

    if similarity > 0.95:
        return "DUPLICATE"

    elif similarity >= 0.85:
        return "UPDATE"

    elif similarity >= 0.70:
        return "COEXIST"

    return "NEW"


def detect_conflict(candidate_text: str) -> dict:
    """
    Generate embedding for candidate text,
    search pgvector,
    classify conflict,
    return conflict details.
    """

    # Generate embedding
    embedding_response = client.embeddings.create(
        model="text-embedding-3-small",
        input=candidate_text
    )

    candidate_embedding = embedding_response.data[0].embedding

    # Search similar nodes
    response = supabase.rpc(
        "match_knowledge_nodes",
        {
            "query_embedding": candidate_embedding,
            "match_threshold": 0.0,
            "match_count": 5,
            "p_org_id": "supra"
        }
    ).execute()

    # No matches found
    if not response.data:
        return {
            "classification": "NEW",
            "similarity": 0.0,
            "existing_node_id": None,
            "existing_title": None
        }

    # Best match
    best_match = response.data[0]

    similarity = float(best_match["similarity"])

    classification = classify_similarity(similarity)

    return {
        "classification": classification,
        "similarity": similarity,
        "existing_node_id": best_match["id"],
        "existing_title": best_match["title"]
    }