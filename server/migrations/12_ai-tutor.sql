-- Module 12: AI Study Assistant & Concept Explainer
CREATE TABLE IF NOT EXISTS tutor_sessions (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  student_user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  course_id INTEGER REFERENCES courses(id) ON DELETE SET NULL,
  topic TEXT NOT NULL,
  question TEXT NOT NULL,
  explanation TEXT NOT NULL,
  flashcards_json TEXT NOT NULL DEFAULT '[]',
  created_at TEXT NOT NULL DEFAULT (datetime('now'))
);

CREATE INDEX IF NOT EXISTS idx_tutor_student ON tutor_sessions(student_user_id);
