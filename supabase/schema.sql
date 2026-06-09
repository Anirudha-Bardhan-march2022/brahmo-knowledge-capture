CREATE EXTENSION IF NOT EXISTS vector;

CREATE TABLE organizations (
    id TEXT PRIMARY KEY,
    name TEXT NOT NULL,
    config JSONB DEFAULT '{}',
    created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE hierarchy_levels (
    id TEXT PRIMARY KEY,
    org_id TEXT NOT NULL REFERENCES organizations(id),
    level_number INTEGER NOT NULL,
    level_name TEXT NOT NULL,
    department TEXT
);

CREATE TABLE knowledge_nodes (
    id TEXT PRIMARY KEY,
    org_id TEXT NOT NULL REFERENCES organizations(id),
    hierarchy_level_id TEXT REFERENCES hierarchy_levels(id),
    type TEXT NOT NULL CHECK (type IN ('CONSTRAINT', 'DECISION', 'ANTI_PATTERN', 'FACT')),
    title TEXT NOT NULL,
    content TEXT NOT NULL,
    importance DECIMAL(3,2) NOT NULL,
    status TEXT DEFAULT 'ACTIVE' CHECK (status IN (
        'ACTIVE', 'REVIEW_REQUIRED', 'SUPERSEDED', 'PENDING_CONFIRMATION', 'DISMISSED'
    )),
    department TEXT,
    zone INTEGER DEFAULT 1,
    embedding vector(1536),       -- pgvector embedding for similarity search
    source TEXT DEFAULT 'MANUAL', -- MANUAL | CAPTURE | QUESTION | SEED
    created_by TEXT NOT NULL,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE capture_candidates (
    id TEXT PRIMARY KEY DEFAULT gen_random_uuid()::text,
    org_id TEXT NOT NULL,
    session_id TEXT,
    transcript TEXT NOT NULL,
    candidate_type TEXT NOT NULL,
    candidate_title TEXT NOT NULL,
    candidate_content TEXT NOT NULL,
    importance DECIMAL(3,2),
    confidence DECIMAL(3,2) NOT NULL,
    routing_tier TEXT NOT NULL CHECK (routing_tier IN ('HIGH', 'MEDIUM', 'LOW')),
    suggested_level TEXT,
    department TEXT,
    conflict_type TEXT CHECK (conflict_type IN ('DUPLICATE', 'UPDATE', 'COEXIST', 'NEW', 'SUPERSEDE')),
    conflict_node_id TEXT REFERENCES knowledge_nodes(id),
    conflict_similarity DECIMAL(3,2),
    status TEXT DEFAULT 'PENDING' CHECK (status IN (
        'PENDING', 'AUTO_CAPTURED', 'CONFIRMED', 'MERGED', 'DISMISSED', 'UNDONE'
    )),
    action_taken TEXT,          -- what the doctor chose
    action_reason TEXT,         -- why (for dismissed)
    reviewed_by TEXT,
    reviewed_at TIMESTAMPTZ,
    node_id TEXT REFERENCES knowledge_nodes(id),  -- created node (if confirmed)
    embedding vector(1536),
    created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE users (
    id TEXT PRIMARY KEY,
    org_id TEXT NOT NULL REFERENCES organizations(id),
    name TEXT NOT NULL,
    role TEXT NOT NULL,
    department TEXT NOT NULL
);

CREATE TABLE patients (
    id TEXT PRIMARY KEY,
    org_id TEXT NOT NULL,
    name TEXT NOT NULL,
    age INTEGER,
    gender TEXT,
    conditions TEXT[],
    notes TEXT
);

CREATE TABLE event_log (
    id TEXT PRIMARY KEY DEFAULT gen_random_uuid()::text,
    entity_type TEXT NOT NULL,  -- 'capture_candidate' | 'knowledge_node'
    entity_id TEXT NOT NULL,
    action TEXT NOT NULL,       -- CAPTURE_DETECTED, CAPTURE_CONFIRMED, CAPTURE_DISMISSED, etc.
    payload JSONB DEFAULT '{}',
    actor_id TEXT NOT NULL,
    org_id TEXT NOT NULL,
    timestamp TIMESTAMPTZ DEFAULT NOW()
);

-- Indexes
CREATE INDEX idx_nodes_embedding ON knowledge_nodes USING ivfflat (embedding vector_cosine_ops) WITH (lists = 10);
CREATE INDEX idx_nodes_org ON knowledge_nodes(org_id);
CREATE INDEX idx_nodes_dept ON knowledge_nodes(department);
CREATE INDEX idx_candidates_org ON capture_candidates(org_id);
CREATE INDEX idx_candidates_status ON capture_candidates(status);
