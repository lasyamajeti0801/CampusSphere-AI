import { readdirSync, readFileSync, existsSync } from 'node:fs';
import { join } from 'node:path';
import { withTransaction } from './connection.mjs';

/**
 * Runs all pending *.sql migration files in alphabetical order.
 * Records applied migrations in the _migrations table for idempotency.
 */
export function runMigrations(db, migrationsDir) {
  db.exec(`
    CREATE TABLE IF NOT EXISTS _migrations (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL UNIQUE,
      applied_at TEXT NOT NULL DEFAULT (datetime('now'))
    );
  `);

  if (!existsSync(migrationsDir)) {
    return { applied: [], skipped: [] };
  }

  const files = readdirSync(migrationsDir)
    .filter((file) => file.endsWith('.sql'))
    .sort();

  const existingRows = db.prepare('SELECT name FROM _migrations').all();
  const appliedSet = new Set(existingRows.map((row) => row.name));

  const applied = [];
  const skipped = [];

  for (const file of files) {
    if (appliedSet.has(file)) {
      skipped.push(file);
      continue;
    }

    const sql = readFileSync(join(migrationsDir, file), 'utf8');
    withTransaction(db, (conn) => {
      conn.exec(sql);
      conn.prepare('INSERT INTO _migrations (name) VALUES (?)').run(file);
    });
    applied.push(file);
  }

  return { applied, skipped };
}
