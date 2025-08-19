-- Postgres core schema (condensed)
CREATE EXTENSION IF NOT EXISTS pgcrypto;

CREATE TABLE users (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  email TEXT UNIQUE NOT NULL,
  name TEXT,
  role TEXT DEFAULT 'learner',
  created_at TIMESTAMP WITH TIME ZONE DEFAULT now()
);

CREATE TABLE labs (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title TEXT,
  provider TEXT,
  image_ref TEXT,
  difficulty TEXT,
  template JSONB
);

CREATE TABLE lab_sessions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  lab_id UUID REFERENCES labs(id),
  user_id UUID REFERENCES users(id),
  session_namespace TEXT,
  k8s_pod_name TEXT,
  started_at TIMESTAMP WITH TIME ZONE DEFAULT now(),
  expires_at TIMESTAMP WITH TIME ZONE,
  status TEXT,
  result JSONB
);
