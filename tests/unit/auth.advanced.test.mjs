import test from 'node:test';
import assert from 'node:assert/strict';
import { join } from 'node:path';
import { createDatabase } from '../../server/db/connection.mjs';
import { runMigrations } from '../../server/db/migrator.mjs';
import { AuthAdvancedService } from '../../server/modules/auth/auth.advanced.mjs';

test('auth advanced: scoreLoginRisk analyzes module state', () => {
  const db = createDatabase(':memory:');
  runMigrations(db, join(process.cwd(), 'server', 'migrations'));
  const adv = new AuthAdvancedService(db);
  const result = adv.scoreLoginRisk({ sample: true });
  assert.equal(result.module, 'auth');
  assert.ok(result.recordsAnalyzed >= 0);
  db.close();
});
