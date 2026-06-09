from pydantic import BaseModel
from typing import List

class ConflictResult(BaseModel):
    classification: str
    similarity: float
    existing_node_id: str
    existing_title: str
    available_actions: List[str]