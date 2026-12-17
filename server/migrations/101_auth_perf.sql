-- Performance composite index for Module 01 (auth)
CREATE INDEX IF NOT EXISTS idx_users_role_status_created ON users(role, status, created_at);
