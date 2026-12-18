-- Performance composite index for Module 15 (messaging)
CREATE INDEX IF NOT EXISTS idx_msg_channel_created ON campus_messages(channel_type, created_at);
