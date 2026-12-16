import test from 'node:test';
import assert from 'node:assert/strict';
import { join } from 'node:path';
import { createDatabase } from '../../server/db/connection.mjs';
import { runMigrations } from '../../server/db/migrator.mjs';
import { DepartmentsRepository } from '../../server/modules/departments/departments.repo.mjs';

test('departments schema: migration applies cleanly and repository instantiates', () => {
  const db = createDatabase(':memory:');
  const result = runMigrations(db, join(process.cwd(), 'server', 'migrations'));
  assert.ok(result.applied.includes('04_departments.sql'));
  const repo = new DepartmentsRepository(db);
  assert.ok(repo.db);
  db.close();
});
