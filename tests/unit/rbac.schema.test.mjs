import test from 'node:test';
import assert from 'node:assert/strict';
import { join } from 'node:path';
import { createDatabase } from '../../server/db/connection.mjs';
import { runMigrations } from '../../server/db/migrator.mjs';
import { RbacRepository } from '../../server/modules/rbac/rbac.repo.mjs';

test('rbac schema: migration applies cleanly and repository instantiates', () => {
  const db = createDatabase(':memory:');
  const result = runMigrations(db, join(process.cwd(), 'server', 'migrations'));
  assert.ok(result.applied.includes('02_rbac.sql'));
  const repo = new RbacRepository(db);
  assert.ok(repo.db);
  db.close();
});
