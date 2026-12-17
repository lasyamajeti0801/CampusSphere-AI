import test from 'node:test';
import assert from 'node:assert/strict';
import { join } from 'node:path';
import { createDatabase } from '../../server/db/connection.mjs';
import { runMigrations } from '../../server/db/migrator.mjs';
import { AdminAdvancedService } from '../../server/modules/admin/admin.advanced.mjs';

test('admin advanced: summarizeAuditActivity analyzes module state', () => {
  const db = createDatabase(':memory:');
  runMigrations(db, join(process.cwd(), 'server', 'migrations'));
  const adv = new AdminAdvancedService(db);
  const result = adv.summarizeAuditActivity({ sample: true });
  assert.equal(result.module, 'admin');
  assert.ok(result.recordsAnalyzed >= 0);
  db.close();
});
