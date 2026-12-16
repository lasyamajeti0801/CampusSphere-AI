-- Module 03: Student & Faculty Directory Profiles
CREATE TABLE IF NOT EXISTS campus_profiles (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  user_id INTEGER NOT NULL UNIQUE REFERENCES users(id) ON DELETE CASCADE,
  display_name TEXT NOT NULL,
  classification TEXT NOT NULL CHECK (classification IN ('undergraduate', 'graduate', 'faculty', 'advisor', 'staff')),
  cohort_year INTEGER,
  major_or_title TEXT NOT NULL DEFAULT 'Undeclared',
  bio TEXT NOT NULL DEFAULT '',
  skills_json TEXT NOT NULL DEFAULT '[]',
  office_location TEXT,
  created_at TEXT NOT NULL DEFAULT (datetime('now')),
  updated_at TEXT NOT NULL DEFAULT (datetime('now'))
);

CREATE INDEX IF NOT EXISTS idx_profiles_classification ON campus_profiles(classification);
CREATE INDEX IF NOT EXISTS idx_profiles_cohort ON campus_profiles(cohort_year);
