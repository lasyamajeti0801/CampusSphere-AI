import test from 'node:test';
import assert from 'node:assert/strict';
import { join } from 'node:path';
import { createDatabase } from '../../server/db/connection.mjs';
import { runMigrations } from '../../server/db/migrator.mjs';
import { RbacAdvancedService } from '../../server/modules/rbac/rbac.advanced.mjs';

test('rbac advanced: auditOverprivilegedRoles analyzes module state', () => {
  const db = createDatabase(':memory:');
  runMigrations(db, join(process.cwd(), 'server', 'migrations'));
  const adv = new RbacAdvancedService(db);
  const result = adv.auditOverprivilegedRoles({ sample: true });
  assert.equal(result.module, 'rbac');
  assert.ok(result.recordsAnalyzed >= 0);
  db.close();
});
