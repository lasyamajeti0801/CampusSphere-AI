-- Performance composite index for Module 24 (analytics)
CREATE INDEX IF NOT EXISTS idx_retention_tier_score ON retention_assessments(risk_tier, risk_score);
