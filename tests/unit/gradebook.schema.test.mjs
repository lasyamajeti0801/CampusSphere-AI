import test from 'node:test';
import assert from 'node:assert/strict';
import { join } from 'node:path';
import { createDatabase } from '../../server/db/connection.mjs';
import { runMigrations } from '../../server/db/migrator.mjs';
import { GradebookRepository } from '../../server/modules/gradebook/gradebook.repo.mjs';

test('gradebook schema: migration applies cleanly and repository instantiates', () => {
  const db = createDatabase(':memory:');
  const result = runMigrations(db, join(process.cwd(), 'server', 'migrations'));
  assert.ok(result.applied.includes('10_gradebook.sql'));
  const repo = new GradebookRepository(db);
  assert.ok(repo.db);
  db.close();
});
