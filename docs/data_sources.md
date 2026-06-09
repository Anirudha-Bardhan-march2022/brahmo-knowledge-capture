# Data Sources

## Clinical Transcript Data

Source: Assessment-provided transcripts

Examples:

* Ramaiah knee pain transcript
* Aadhya follow-up transcript

Purpose:

* Testing extraction pipeline
* Testing confidence routing
* Testing conflict detection

---

## Knowledge Nodes

Source: Seed data created for assessment

Files:

* supabase/seed.sql

Purpose:

* Conflict detection testing
* Similarity matching
* Hierarchy placement testing

---

## Hierarchy Levels

Source:

* Supabase hierarchy_levels table

Purpose:

* Knowledge placement
* Patient level routing
* Department level routing

---

## User Profiles

Source:

* Assessment seed users

Profiles:

* Dr. Sharma
* Dr. Vikram
* Nurse Priya

Purpose:

* Actor attribution
* Event logging

---

## Embeddings

Source:

* OpenAI Embedding API

Model:

* text-embedding-3-small

Purpose:

* Semantic similarity search
* pgvector conflict detection

---

## Clinical Decisions

Source:

* Synthetic assessment data

Note:

No real patient data was used.
All examples are assessment-provided or synthetic.
