-- Performance composite index for Module 22 (career)
CREATE INDEX IF NOT EXISTS idx_career_type_loc ON career_opportunities(opportunity_type, location);
