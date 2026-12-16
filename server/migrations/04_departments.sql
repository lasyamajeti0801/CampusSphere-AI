-- Module 04: Academic Departments & Programs
CREATE TABLE IF NOT EXISTS departments (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  code TEXT NOT NULL UNIQUE,
  name TEXT NOT NULL,
  school TEXT NOT NULL,
  chair_user_id INTEGER REFERENCES users(id) ON DELETE SET NULL,
  building TEXT,
  created_at TEXT NOT NULL DEFAULT (datetime('now'))
);

CREATE TABLE IF NOT EXISTS degree_programs (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  department_id INTEGER NOT NULL REFERENCES departments(id) ON DELETE CASCADE,
  code TEXT NOT NULL UNIQUE,
  title TEXT NOT NULL,
  degree_level TEXT NOT NULL CHECK (degree_level IN ('BS', 'BA', 'MS', 'MA', 'PhD', 'Certificate')),
  required_credits INTEGER NOT NULL DEFAULT 120 CHECK (required_credits > 0),
  created_at TEXT NOT NULL DEFAULT (datetime('now'))
);

CREATE INDEX IF NOT EXISTS idx_programs_dept ON degree_programs(department_id);
