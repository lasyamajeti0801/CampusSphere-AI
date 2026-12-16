-- Module 13: Learning Materials & Module Repository
CREATE TABLE IF NOT EXISTS learning_materials (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  course_id INTEGER NOT NULL REFERENCES courses(id) ON DELETE CASCADE,
  week_number INTEGER NOT NULL DEFAULT 1,
  title TEXT NOT NULL,
  content_type TEXT NOT NULL CHECK (content_type IN ('lecture', 'video', 'reading', 'lab')),
  resource_url TEXT NOT NULL,
  duration_minutes INTEGER NOT NULL DEFAULT 30,
  created_at TEXT NOT NULL DEFAULT (datetime('now'))
);

CREATE TABLE IF NOT EXISTS material_progress (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  material_id INTEGER NOT NULL REFERENCES learning_materials(id) ON DELETE CASCADE,
  student_user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  completed INTEGER NOT NULL DEFAULT 1,
  completed_at TEXT NOT NULL DEFAULT (datetime('now')),
  UNIQUE(material_id, student_user_id)
);

CREATE INDEX IF NOT EXISTS idx_materials_course ON learning_materials(course_id, week_number);
