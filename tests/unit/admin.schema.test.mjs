import test from 'node:test';
import assert from 'node:assert/strict';
import { join } from 'node:path';
import { createDatabase } from '../../server/db/connection.mjs';
import { runMigrations } from '../../server/db/migrator.mjs';
import { AdminRepository } from '../../server/modules/admin/admin.repo.mjs';

test('admin schema: migration applies cleanly and repository instantiates', () => {
  const db = createDatabase(':memory:');
  const result = runMigrations(db, join(process.cwd(), 'server', 'migrations'));
  assert.ok(result.applied.includes('25_admin.sql'));
  const repo = new AdminRepository(db);
  assert.ok(repo.db);
  db.close();
});
