-- Performance composite index for Module 09 (assignments)
CREATE INDEX IF NOT EXISTS idx_submissions_asg_score ON assignment_submissions(assignment_id, final_score);
