-- Performance composite index for Module 05 (courses)
CREATE INDEX IF NOT EXISTS idx_courses_dept_level_active ON courses(department_id, level, is_active);
