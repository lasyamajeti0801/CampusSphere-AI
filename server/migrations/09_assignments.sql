-- Module 09: Assignments & Rubric Submissions
CREATE TABLE IF NOT EXISTS assignments (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  section_id INTEGER NOT NULL REFERENCES course_sections(id) ON DELETE CASCADE,
  title TEXT NOT NULL,
  instructions TEXT NOT NULL DEFAULT '',
  max_points REAL NOT NULL DEFAULT 100 CHECK (max_points > 0),
  weight_percent REAL NOT NULL DEFAULT 10 CHECK (weight_percent > 0 AND weight_percent <= 100),
  due_at TEXT NOT NULL,
  late_penalty_per_day REAL NOT NULL DEFAULT 10,
  created_at TEXT NOT NULL DEFAULT (datetime('now'))
);

CREATE TABLE IF NOT EXISTS assignment_submissions (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  assignment_id INTEGER NOT NULL REFERENCES assignments(id) ON DELETE CASCADE,
  student_user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  content_url TEXT NOT NULL,
  notes TEXT NOT NULL DEFAULT '',
  raw_score REAL,
  penalty_applied REAL NOT NULL DEFAULT 0,
  final_score REAL,
  rubric_feedback TEXT,
  submitted_at TEXT NOT NULL DEFAULT (datetime('now')),
  graded_at TEXT,
  UNIQUE(assignment_id, student_user_id)
);

CREATE INDEX IF NOT EXISTS idx_assignments_section ON assignments(section_id);
