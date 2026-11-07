CREATE TABLE IF NOT EXISTS joyce_memory (
 user_id text PRIMARY KEY,
 revision integer NOT NULL DEFAULT 0,
 data jsonb NOT NULL DEFAULT '{"profile":{},"artifacts":[],"workItems":[],"turns":[]}'::jsonb,
 updated_at timestamptz NOT NULL DEFAULT now()
);
CREATE TABLE IF NOT EXISTS joyce_turns (
 user_id text NOT NULL,
 request_id text NOT NULL,
 status text NOT NULL CHECK (status IN ('running','cancelled','completed','failed')),
 response jsonb,
 created_at timestamptz NOT NULL DEFAULT now(),
 PRIMARY KEY (user_id,request_id)
);
