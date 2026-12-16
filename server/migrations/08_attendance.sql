-- Module 08: Smart Attendance & Check-in Tracking
CREATE TABLE IF NOT EXISTS attendance_sessions (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  section_id INTEGER NOT NULL REFERENCES course_sections(id) ON DELETE CASCADE,
  session_date TEXT NOT NULL,
  checkin_code TEXT NOT NULL,
  topic TEXT NOT NULL DEFAULT '',
  is_open INTEGER NOT NULL DEFAULT 1,
  created_at TEXT NOT NULL DEFAULT (datetime('now')),
  UNIQUE(section_id, session_date)
);

CREATE TABLE IF NOT EXISTS attendance_records (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  session_id INTEGER NOT NULL REFERENCES attendance_sessions(id) ON DELETE CASCADE,
  student_user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  status TEXT NOT NULL CHECK (status IN ('present', 'late', 'excused', 'absent')),
  checked_in_at TEXT NOT NULL DEFAULT (datetime('now')),
  UNIQUE(session_id, student_user_id)
);

CREATE INDEX IF NOT EXISTS idx_att_records_student ON attendance_records(student_user_id);
