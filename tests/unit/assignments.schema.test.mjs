import test from 'node:test';
import assert from 'node:assert/strict';
import { join } from 'node:path';
import { createDatabase } from '../../server/db/connection.mjs';
import { runMigrations } from '../../server/db/migrator.mjs';
import { AssignmentsRepository } from '../../server/modules/assignments/assignments.repo.mjs';

test('assignments schema: migration applies cleanly and repository instantiates', () => {
  const db = createDatabase(':memory:');
  const result = runMigrations(db, join(process.cwd(), 'server', 'migrations'));
  assert.ok(result.applied.includes('09_assignments.sql'));
  const repo = new AssignmentsRepository(db);
  assert.ok(repo.db);
  db.close();
});
