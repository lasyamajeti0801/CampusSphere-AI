-- Module 02: Role-Based Access Control & Campus Permissions
CREATE TABLE IF NOT EXISTS rbac_permissions (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  code TEXT NOT NULL UNIQUE,
  resource TEXT NOT NULL,
  action TEXT NOT NULL,
  description TEXT NOT NULL,
  created_at TEXT NOT NULL DEFAULT (datetime('now'))
);

CREATE TABLE IF NOT EXISTS rbac_role_permissions (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  role TEXT NOT NULL,
  permission_code TEXT NOT NULL REFERENCES rbac_permissions(code) ON DELETE CASCADE,
  scope TEXT NOT NULL DEFAULT 'campus',
  created_at TEXT NOT NULL DEFAULT (datetime('now')),
  UNIQUE(role, permission_code, scope)
);

CREATE TABLE IF NOT EXISTS rbac_user_overrides (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  permission_code TEXT NOT NULL REFERENCES rbac_permissions(code) ON DELETE CASCADE,
  effect TEXT NOT NULL CHECK (effect IN ('allow', 'deny')),
  reason TEXT,
  created_at TEXT NOT NULL DEFAULT (datetime('now')),
  UNIQUE(user_id, permission_code)
);

CREATE INDEX IF NOT EXISTS idx_rbac_role_perms_role ON rbac_role_permissions(role);
