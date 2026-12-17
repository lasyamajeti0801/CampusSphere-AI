-- Performance composite index for Module 12 (ai-tutor)
CREATE INDEX IF NOT EXISTS idx_tutor_course_created ON tutor_sessions(course_id, created_at);
