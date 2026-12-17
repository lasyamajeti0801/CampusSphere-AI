-- Performance composite index for Module 25 (admin)
CREATE INDEX IF NOT EXISTS idx_audit_resource_created ON audit_logs(resource, created_at);
