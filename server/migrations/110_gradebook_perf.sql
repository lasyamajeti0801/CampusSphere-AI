-- Performance composite index for Module 10 (gradebook)
CREATE INDEX IF NOT EXISTS idx_grades_section_letter ON course_grades(section_id, letter_grade);
