-- Performance composite index for Module 06 (sections)
CREATE INDEX IF NOT EXISTS idx_sections_term_course_cap ON course_sections(term_id, course_id, capacity);
