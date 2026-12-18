-- Performance composite index for Module 04 (departments)
CREATE INDEX IF NOT EXISTS idx_programs_level_credits ON degree_programs(degree_level, required_credits);
