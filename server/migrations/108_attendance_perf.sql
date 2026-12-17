-- Performance composite index for Module 08 (attendance)
CREATE INDEX IF NOT EXISTS idx_att_session_status ON attendance_records(session_id, status);
