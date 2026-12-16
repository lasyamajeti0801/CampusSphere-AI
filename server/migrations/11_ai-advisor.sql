-- Module 11: AI Academic Advisor & Degree Planner
CREATE TABLE IF NOT EXISTS advisor_plans (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  student_user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  target_program_id INTEGER REFERENCES degree_programs(id) ON DELETE SET NULL,
  career_goal TEXT NOT NULL DEFAULT '',
  recommended_courses_json TEXT NOT NULL DEFAULT '[]',
  credit_load INTEGER NOT NULL DEFAULT 0,
  ai_rationale TEXT NOT NULL DEFAULT '',
  created_at TEXT NOT NULL DEFAULT (datetime('now'))
);

CREATE INDEX IF NOT EXISTS idx_advisor_plans_student ON advisor_plans(student_user_id);
