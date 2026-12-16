import test from 'node:test';
import assert from 'node:assert/strict';
import { join } from 'node:path';
import { createDatabase } from '../../server/db/connection.mjs';
import { runMigrations } from '../../server/db/migrator.mjs';
import { CareerRepository } from '../../server/modules/career/career.repo.mjs';

test('career schema: migration applies cleanly and repository instantiates', () => {
  const db = createDatabase(':memory:');
  const result = runMigrations(db, join(process.cwd(), 'server', 'migrations'));
  assert.ok(result.applied.includes('22_career.sql'));
  const repo = new CareerRepository(db);
  assert.ok(repo.db);
  db.close();
});
