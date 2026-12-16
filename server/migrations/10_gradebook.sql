-- Module 10: Gradebook & GPA Analytics
CREATE TABLE IF NOT EXISTS course_grades (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  student_user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  section_id INTEGER NOT NULL REFERENCES course_sections(id) ON DELETE CASCADE,
  numeric_score REAL NOT NULL CHECK (numeric_score >= 0 AND numeric_score <= 100),
  letter_grade TEXT NOT NULL,
  grade_points REAL NOT NULL,
  credits INTEGER NOT NULL DEFAULT 3,
  published_at TEXT NOT NULL DEFAULT (datetime('now')),
  UNIQUE(student_user_id, section_id)
);

CREATE INDEX IF NOT EXISTS idx_gradebook_student ON course_grades(student_user_id);
