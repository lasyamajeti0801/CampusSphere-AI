-- Module 23: Research Labs & Grant Collaboration
CREATE TABLE IF NOT EXISTS research_labs (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  name TEXT NOT NULL UNIQUE,
  pi_user_id INTEGER REFERENCES users(id) ON DELETE SET NULL,
  focus_area TEXT NOT NULL,
  grant_budget_cents INTEGER NOT NULL DEFAULT 0
);

CREATE TABLE IF NOT EXISTS research_milestones (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  lab_id INTEGER NOT NULL REFERENCES research_labs(id) ON DELETE CASCADE,
  title TEXT NOT NULL,
  status TEXT NOT NULL DEFAULT 'planned' CHECK (status IN ('planned', 'active', 'completed')),
  due_date TEXT NOT NULL
);
