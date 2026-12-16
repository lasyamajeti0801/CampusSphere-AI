export class FinanceRepository {
  constructor(db) {
    this.db = db;
  }

  addEntry({ studentUserId, entryType, amountCents, description }) {
    const res = this.db
      .prepare('INSERT INTO ledger_entries (student_user_id, entry_type, amount_cents, description) VALUES (?, ?, ?, ?)')
      .run(studentUserId, entryType, amountCents, description);
    return this.db.prepare('SELECT * FROM ledger_entries WHERE id = ?').get(Number(res.lastInsertRowid));
  }

  listEntries(studentUserId) {
    if (studentUserId) {
      return this.db.prepare('SELECT * FROM ledger_entries WHERE student_user_id = ? ORDER BY id DESC').all(studentUserId);
    }
    return this.db.prepare('SELECT * FROM ledger_entries ORDER BY id DESC LIMIT 100').all();
  }
}
