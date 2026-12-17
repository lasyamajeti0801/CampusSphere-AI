-- Performance composite index for Module 13 (lms-content)
CREATE INDEX IF NOT EXISTS idx_lms_type_week ON learning_materials(content_type, week_number);
