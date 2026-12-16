-- Module 06: Term Scheduling & Course Sections
CREATE TABLE IF NOT EXISTS academic_terms (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  code TEXT NOT NULL UNIQUE,
  name TEXT NOT NULL,
  start_date TEXT NOT NULL,
  end_date TEXT NOT NULL,
  is_current INTEGER NOT NULL DEFAULT 0
);

CREATE TABLE IF NOT EXISTS course_sections (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  term_id INTEGER NOT NULL REFERENCES academic_terms(id) ON DELETE CASCADE,
  course_id INTEGER NOT NULL REFERENCES courses(id) ON DELETE CASCADE,
  section_code TEXT NOT NULL,
  instructor_user_id INTEGER REFERENCES users(id) ON DELETE SET NULL,
  room TEXT NOT NULL,
  days_pattern TEXT NOT NULL,
  start_minute INTEGER NOT NULL CHECK (start_minute BETWEEN 420 AND 1320),
  end_minute INTEGER NOT NULL CHECK (end_minute > start_minute),
  capacity INTEGER NOT NULL DEFAULT 30 CHECK (capacity > 0),
  enrolled_count INTEGER NOT NULL DEFAULT 0,
  UNIQUE(term_id, course_id, section_code)
);

CREATE INDEX IF NOT EXISTS idx_sections_term_room ON course_sections(term_id, room);
