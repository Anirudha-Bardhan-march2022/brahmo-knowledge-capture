# BRAHMO Capture Pipeline

## Overview

BRAHMO Capture converts doctor transcripts into structured knowledge nodes.

Features:

- Transcript review
- LLM extraction
- Confidence routing
- Conflict detection using pgvector
- Knowledge node creation
- Event logging

## Technology Stack

Frontend:
- React
- TypeScript
- Tailwind CSS

Backend:
- FastAPI
- Python

Database:
- Supabase PostgreSQL
- pgvector

## Running Frontend

npm install
npm run dev

## Running Backend

pip install -r requirements.txt
uvicorn backend.main:app --reload