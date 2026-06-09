import os
import uuid

from dotenv import load_dotenv
from supabase import create_client

load_dotenv()

supabase = create_client(
    os.getenv("SUPABASE_URL"),
    os.getenv("SUPABASE_KEY")
)


def get_hierarchy_level_id(
    suggested_level: str,
    department: str | None,
    patient_name: str | None = None
):
    if suggested_level == "hospital":
        return "HL-01"

    if suggested_level == "department":
        if department == "ortho":
            return "HL-05-ORTHO"

        if department == "medicine":
            return "HL-05-MED"

        if department == "paediatrics":
            return "HL-05-PAEDS"

    if suggested_level == "patient":
        if patient_name == "Ramaiah":
            return "HL-12-RAMAIAH"

        if patient_name == "Aadhya":
            return "HL-12-AADHYA"

    return "HL-01"


def confirm_node(
    candidate,
    patient_name,
    actor_id
):

    """
    Create a new knowledge node from a confirmed candidate.
    """
    
    hierarchy_level_id = get_hierarchy_level_id(
        candidate["suggested_level"],
        candidate["department"],
        patient_name
    )

    node_id = str(uuid.uuid4())

    node_result = supabase.table(
        "knowledge_nodes"
    ).insert(
        {
            "id": node_id,
            "org_id": "supra",
            "hierarchy_level_id": hierarchy_level_id,
            "type": candidate["type"],
            "title": candidate["title"],
            "content": candidate["content"],
            "importance": candidate["importance"],
            "status": "ACTIVE",
            "department": candidate["department"],
            "source": "CAPTURE",
            "created_by": actor_id
        }
    ).execute()

    supabase.table(
        "event_log"
    ).insert(
        {
            "entity_type": "knowledge_node",
            "entity_id": node_id,
            "action": "CAPTURE_CONFIRMED",
            "actor_id": actor_id,
            "org_id": "supra"
        }
    ).execute()

    return node_result.data


def dismiss_candidate(
    candidate_id,
    reason,
    actor_id
):

    """
    Dismiss a candidate and record the reason.
    """
    result = supabase.table(
        "event_log"
    ).insert(
        {
            "entity_type": "capture_candidate",
            "entity_id": candidate_id,
            "action": "CAPTURE_DISMISSED",
            "payload": {
                "reason": reason
            },
            "actor_id": actor_id,
            "org_id": "supra"
        }
    ).execute()

    return result.data


def merge_node(
    existing_node_id,
    new_content,
    actor_id
):

    """
    Merge new information into an existing node.
    """
    existing = (
        supabase.table("knowledge_nodes")
        .select("*")
        .eq("id", existing_node_id)
        .execute()
    )

    if not existing.data:
        raise ValueError(
            f"Node {existing_node_id} not found"
        )

    node = existing.data[0]

    merged_content = (
        node["content"]
        + "\n\n"
        + new_content
    )

    update_result = (
        supabase.table("knowledge_nodes")
        .update(
            {
                "content": merged_content
            }
        )
        .eq("id", existing_node_id)
        .execute()
    )

    supabase.table("event_log").insert(
        {
            "entity_type": "knowledge_node",
            "entity_id": existing_node_id,
            "action": "CAPTURE_MERGED",
            "payload": {
                "added_content": new_content
            },
            "actor_id": actor_id,
            "org_id": "supra"
        }
    ).execute()

    return update_result.data