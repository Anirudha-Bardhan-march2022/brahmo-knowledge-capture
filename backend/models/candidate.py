from pydantic import BaseModel
from typing import Optional

class CaptureCandidate(BaseModel):
    type: str
    title: str
    content: str
    importance: float
    confidence: float
    suggested_level: str
    department: Optional[str] = None
    rationale: str