-- Performance composite index for Module 11 (ai-advisor)
CREATE INDEX IF NOT EXISTS idx_advisor_student_created ON advisor_plans(student_user_id, created_at);
