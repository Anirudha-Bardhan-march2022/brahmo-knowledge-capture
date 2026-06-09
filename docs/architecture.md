1. Architecture Overview

Doctor Voice / Transcript
↓
Transcript Review
↓
LLM Extraction
↓
Confidence Routing
↓
Conflict Detection (pgvector)
↓
Doctor Confirmation
↓
Knowledge Node Creation
↓
Event Log

2. Extraction Strategy

The transcript is processed by an LLM extraction service which converts free-form clinical conversation into structured knowledge candidates.

Each candidate contains:

type
title
content
importance
confidence
suggested_level
department
rationale

Supported knowledge types:

FACT
DECISION
CONSTRAINT
ANTI_PATTERN

Example:

Transcript:

"Paracetamol continue cheyandi, Tramadol try cheddham."

Extracted Candidate:

Type: DECISION

Title: Continue Paracetamol

Content: Paracetamol should be continued for pain management.

Confidence: 0.90

Suggested Level: Patient

Department: Medicine

3. Confidence Routing

HIGH (>0.85)→ Auto Capture
MEDIUM (0.60-0.85)→ Review Card
LOW (<0.60)→ Explicit Input

4. Conflict Thresholds
   Conflict detection uses pgvector similarity search against existing knowledge nodes.

> 0.95 DUPLICATE
> 0.85-0.95 UPDATE
> 0.70-0.85 COEXIST
> <0.70 NEW

Potential contradictions may be flagged as SUPERSEDE for doctor review.

5. Hierarchy Placement
   Hierarchy placement is automatically suggested during extraction.

Examples:

Patient-specific treatment decisions
→ Patient Level (L12)

Department guidelines
→ Department Level

Hospital-wide policies
→ Hospital Level

Doctors may override the suggested placement using the hierarchy dropdown before final confirmation.

6. Node Creation Workflow
   Confirm

Creates a new knowledge node.

Actions:

INSERT knowledge_nodes
INSERT event_log
Dismiss

Rejects extracted knowledge.

Actions:

INSERT event_log
action = CAPTURE_DISMISSED
Merge / Update Existing

Enriches an existing knowledge node.

Actions:

UPDATE knowledge_nodes
INSERT event_log
Keep Both

Creates a separate knowledge node while preserving the existing node.

Actions:

INSERT knowledge_nodes
INSERT event_log

7. Performance
   The answer from the assessment:

pgvector similarity search is indexed using IVFFlat.
Similarity search runs in milliseconds.
LLM extraction (~2s) dominates overall latency.
At larger scales index parameters can be tuned.
