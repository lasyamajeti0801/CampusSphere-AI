-- Module 20: Campus Housing & Dining Services
CREATE TABLE IF NOT EXISTS dorm_rooms (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  building TEXT NOT NULL,
  room_number TEXT NOT NULL,
  bed_capacity INTEGER NOT NULL DEFAULT 2,
  occupied_beds INTEGER NOT NULL DEFAULT 0,
  UNIQUE(building, room_number)
);

CREATE TABLE IF NOT EXISTS housing_assignments (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  room_id INTEGER NOT NULL REFERENCES dorm_rooms(id) ON DELETE CASCADE,
  student_user_id INTEGER NOT NULL UNIQUE REFERENCES users(id) ON DELETE CASCADE,
  meal_plan_tier TEXT NOT NULL DEFAULT 'standard',
  meal_balance_cents INTEGER NOT NULL DEFAULT 150000
);

CREATE TABLE IF NOT EXISTS maintenance_tickets (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  room_id INTEGER NOT NULL REFERENCES dorm_rooms(id) ON DELETE CASCADE,
  reporter_user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  issue TEXT NOT NULL,
  status TEXT NOT NULL DEFAULT 'open' CHECK (status IN ('open', 'in_progress', 'resolved'))
);
