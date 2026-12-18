-- Performance composite index for Module 16 (notifications)
CREATE INDEX IF NOT EXISTS idx_notif_priority_created ON notifications(priority, created_at);
