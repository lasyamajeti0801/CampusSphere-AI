-- Performance composite index for Module 19 (library)
CREATE INDEX IF NOT EXISTS idx_library_title_avail ON library_items(title, copies_available);
