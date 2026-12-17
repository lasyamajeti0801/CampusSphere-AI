-- Performance composite index for Module 03 (profiles)
CREATE INDEX IF NOT EXISTS idx_profiles_class_cohort ON campus_profiles(classification, cohort_year);
