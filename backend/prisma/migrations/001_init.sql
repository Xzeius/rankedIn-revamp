-- Rankdin PostgreSQL Schema (raw SQL backup — Prisma is primary)
-- Run: psql -U postgres -c "CREATE DATABASE rankdin;"
-- Then use Prisma migrations for the actual schema

CREATE TABLE IF NOT EXISTS candidates (
  id         SERIAL PRIMARY KEY,
  name       VARCHAR(255) NOT NULL,
  email      VARCHAR(255) UNIQUE NOT NULL,
  resume_url TEXT,
  created_at TIMESTAMP DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS candidate_features (
  id                   SERIAL PRIMARY KEY,
  candidate_id         INT UNIQUE REFERENCES candidates(id) ON DELETE CASCADE,
  skills_similarity    FLOAT DEFAULT 0,      -- 0–10
  skills               TEXT[],               -- array of skill strings
  projects_count       INT DEFAULT 0,
  project_score        FLOAT DEFAULT 0,      -- 0–10 quality
  internships_count    INT DEFAULT 0,
  cgpa                 FLOAT DEFAULT 0,      -- raw e.g. 8.5
  certifications_count INT DEFAULT 0,
  github_score         FLOAT DEFAULT 0,      -- 0–10
  experience_months    INT DEFAULT 0
);

CREATE TABLE IF NOT EXISTS recruiter_preferences (
  id                    SERIAL PRIMARY KEY,
  recruiter_id          VARCHAR(255),
  skills_weight         FLOAT DEFAULT 0.3,
  projects_weight       FLOAT DEFAULT 0.2,
  internships_weight    FLOAT DEFAULT 0.2,
  cgpa_weight           FLOAT DEFAULT 0.2,
  certifications_weight FLOAT DEFAULT 0.1,
  updated_at            TIMESTAMP DEFAULT NOW()
);
