from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel

from backend.capture.transcript_handler import (
    prepare_transcript,
    confirm_transcript
)
from backend.capture.extractor import extract_candidates
from typing import List
from backend.capture.confidence_router import get_tier
from backend.capture.conflict_detector import detect_conflict
from backend.capture.node_creator import (
    confirm_node,
    dismiss_candidate,
    merge_node
)

app = FastAPI(
    title="BRAHMO Capture Pipeline",
    version="1.0.0"
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",
        "http://127.0.0.1:8000"
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

class ExtractRequest(BaseModel):
    transcript: str
    patient_name: str
    patient_context: List = []

class ConfirmRequest(BaseModel):    
    candidate: dict 
    patient_name: str   
    actor_id: str

class DismissRequest(BaseModel):
    candidate_id: str
    reason: str
    actor_id: str

class MergeRequest(BaseModel):
    existing_node_id: str
    new_content: str
    actor_id: str

@app.get("/")
def home():
    return {
        "message": "BRAHMO Capture Pipeline Running"
    }

@app.post("/extract", tags=["Capture"])
def extract(request: ExtractRequest):

    review = prepare_transcript(
        request.transcript
    )

    confirmed = confirm_transcript(
        review["reviewed_transcript"]
    )
    
    candidates = extract_candidates(
        transcript=confirmed["transcript"],
        patient_name=request.patient_name,
        patient_context=request.patient_context
    )

    for candidate in candidates:

        candidate["tier"] = get_tier(
            candidate["confidence"]
        )
        
        candidate["conflict"] = detect_conflict(
            candidate["content"]
        )
    
    return candidates


@app.post("/confirm", tags=["Node Creation"])
def confirm(request: ConfirmRequest):

    return confirm_node(
        request.candidate,
        request.patient_name,
        request.actor_id
    )


@app.post("/dismiss", tags=["Node Creation"])
def dismiss(request: DismissRequest):

    return dismiss_candidate(
        request.candidate_id,
        request.reason,
        request.actor_id
    )


@app.post("/merge", tags=["Node Creation"])
def merge(request: MergeRequest):

    return merge_node(
        request.existing_node_id,
        request.new_content,
        request.actor_id
    )