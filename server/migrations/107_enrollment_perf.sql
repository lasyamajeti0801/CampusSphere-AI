-- Performance composite index for Module 07 (enrollment)
CREATE INDEX IF NOT EXISTS idx_enrollments_student_status ON enrollments(student_user_id, status);
