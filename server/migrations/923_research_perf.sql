-- Performance composite index for Module 23 (research)
CREATE INDEX IF NOT EXISTS idx_research_focus ON research_labs(focus_area);
