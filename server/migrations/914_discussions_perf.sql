-- Performance composite index for Module 14 (discussions)
CREATE INDEX IF NOT EXISTS idx_threads_tag_resolved ON discussion_threads(tag, is_resolved);
