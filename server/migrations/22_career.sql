-- Module 22: Career Services & Internship Matching
CREATE TABLE IF NOT EXISTS career_opportunities (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  company TEXT NOT NULL,
  role_title TEXT NOT NULL,
  opportunity_type TEXT NOT NULL CHECK (opportunity_type IN ('internship', 'full_time', 'co_op')),
  required_skills_json TEXT NOT NULL DEFAULT '[]',
  location TEXT NOT NULL DEFAULT 'Remote',
  created_at TEXT NOT NULL DEFAULT (datetime('now'))
);

CREATE TABLE IF NOT EXISTS career_applications (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  opportunity_id INTEGER NOT NULL REFERENCES career_opportunities(id) ON DELETE CASCADE,
  student_user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  match_score REAL NOT NULL DEFAULT 0,
  status TEXT NOT NULL DEFAULT 'submitted',
  created_at TEXT NOT NULL DEFAULT (datetime('now')),
  UNIQUE(opportunity_id, student_user_id)
);
