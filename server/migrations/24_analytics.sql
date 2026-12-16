-- Module 24: Institutional Analytics & Retention Risk
CREATE TABLE IF NOT EXISTS retention_assessments (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  student_user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  risk_score REAL NOT NULL CHECK (risk_score >= 0 AND risk_score <= 100),
  risk_tier TEXT NOT NULL CHECK (risk_tier IN ('low', 'moderate', 'high')),
  factors_json TEXT NOT NULL DEFAULT '[]',
  assessed_at TEXT NOT NULL DEFAULT (datetime('now'))
);

CREATE INDEX IF NOT EXISTS idx_retention_student ON retention_assessments(student_user_id);
