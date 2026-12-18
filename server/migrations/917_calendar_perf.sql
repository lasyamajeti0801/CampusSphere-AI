-- Performance composite index for Module 17 (calendar)
CREATE INDEX IF NOT EXISTS idx_cal_type_start ON calendar_events(event_type, starts_at);
