-- Module 05: Course Catalog & Prerequisites
CREATE TABLE IF NOT EXISTS courses (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  department_id INTEGER NOT NULL REFERENCES departments(id) ON DELETE CASCADE,
  code TEXT NOT NULL UNIQUE,
  title TEXT NOT NULL,
  description TEXT NOT NULL DEFAULT '',
  credits INTEGER NOT NULL DEFAULT 3 CHECK (credits BETWEEN 1 AND 12),
  level INTEGER NOT NULL DEFAULT 100,
  is_active INTEGER NOT NULL DEFAULT 1,
  created_at TEXT NOT NULL DEFAULT (datetime('now'))
);

CREATE TABLE IF NOT EXISTS course_prerequisites (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  course_id INTEGER NOT NULL REFERENCES courses(id) ON DELETE CASCADE,
  prereq_course_id INTEGER NOT NULL REFERENCES courses(id) ON DELETE CASCADE,
  min_grade TEXT NOT NULL DEFAULT 'C',
  UNIQUE(course_id, prereq_course_id),
  CHECK (course_id != prereq_course_id)
);

CREATE INDEX IF NOT EXISTS idx_courses_dept ON courses(department_id);
