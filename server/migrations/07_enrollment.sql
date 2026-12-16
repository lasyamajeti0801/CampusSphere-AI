-- Module 07: Course Registration & Waitlist Engine
CREATE TABLE IF NOT EXISTS enrollments (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  student_user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  section_id INTEGER NOT NULL REFERENCES course_sections(id) ON DELETE CASCADE,
  status TEXT NOT NULL CHECK (status IN ('enrolled', 'waitlisted', 'dropped', 'completed')),
  waitlist_position INTEGER,
  enrolled_at TEXT NOT NULL DEFAULT (datetime('now')),
  updated_at TEXT NOT NULL DEFAULT (datetime('now')),
  UNIQUE(student_user_id, section_id)
);

CREATE INDEX IF NOT EXISTS idx_enrollments_section_status ON enrollments(section_id, status, waitlist_position);
