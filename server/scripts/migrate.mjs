import { join } from 'node:path';
import { loadConfig } from '../config.mjs';
import { createDatabase } from '../db/connection.mjs';
import { runMigrations } from '../db/migrator.mjs';

const config = loadConfig({ dbPath: process.env.DB_PATH || ':memory:' });
const db = createDatabase(config.dbPath);
const result = runMigrations(db, join(config.rootDir, 'server', 'migrations'));
db.close();

console.log(
  JSON.stringify({
    status: 'migrated',
    applied: result.applied.length,
    skipped: result.skipped.length,
    files: result.applied,
  }),
);
