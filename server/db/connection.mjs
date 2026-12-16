import { DatabaseSync } from 'node:sqlite';

/**
 * Opens a configured SQLite database connection using Node's built-in node:sqlite.
 * Enables foreign key constraints and WAL journal mode for file-backed databases.
 */
export function createDatabase(dbPath = ':memory:') {
  const db = new DatabaseSync(dbPath);
  db.exec('PRAGMA foreign_keys = ON;');
  if (dbPath !== ':memory:') {
    db.exec('PRAGMA journal_mode = WAL;');
  }
  return db;
}

/**
 * Runs a callback inside an explicit SQLite transaction.
 */
export function withTransaction(db, fn) {
  db.exec('BEGIN IMMEDIATE;');
  try {
    const result = fn(db);
    db.exec('COMMIT;');
    return result;
  } catch (err) {
    try {
      db.exec('ROLLBACK;');
    } catch {
      // Ignore rollback errors if connection already rolled back
    }
    throw err;
  }
}
