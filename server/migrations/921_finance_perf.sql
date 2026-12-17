-- Performance composite index for Module 21 (finance)
CREATE INDEX IF NOT EXISTS idx_finance_type_created ON ledger_entries(entry_type, created_at);
