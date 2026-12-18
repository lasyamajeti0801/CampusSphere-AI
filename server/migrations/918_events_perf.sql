-- Performance composite index for Module 18 (events)
CREATE INDEX IF NOT EXISTS idx_events_club_date ON campus_events(club_id, event_date);
