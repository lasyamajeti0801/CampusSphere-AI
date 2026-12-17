-- Performance composite index for Module 20 (housing)
CREATE INDEX IF NOT EXISTS idx_housing_bldg_occ ON dorm_rooms(building, occupied_beds);
