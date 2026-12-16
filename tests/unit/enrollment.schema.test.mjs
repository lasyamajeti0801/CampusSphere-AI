import test from 'node:test';
import assert from 'node:assert/strict';
import { join } from 'node:path';
import { createDatabase } from '../../server/db/connection.mjs';
import { runMigrations } from '../../server/db/migrator.mjs';
import { EnrollmentRepository } from '../../server/modules/enrollment/enrollment.repo.mjs';

test('enrollment schema: migration applies cleanly and repository instantiates', () => {
  const db = createDatabase(':memory:');
  const result = runMigrations(db, join(process.cwd(), 'server', 'migrations'));
  assert.ok(result.applied.includes('07_enrollment.sql'));
  const repo = new EnrollmentRepository(db);
  assert.ok(repo.db);
  db.close();
});
