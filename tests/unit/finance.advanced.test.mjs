import test from 'node:test';
import assert from 'node:assert/strict';
import { join } from 'node:path';
import { createDatabase } from '../../server/db/connection.mjs';
import { runMigrations } from '../../server/db/migrator.mjs';
import { FinanceAdvancedService } from '../../server/modules/finance/finance.advanced.mjs';

test('finance advanced: computeInstallmentSchedule analyzes module state', () => {
  const db = createDatabase(':memory:');
  runMigrations(db, join(process.cwd(), 'server', 'migrations'));
  const adv = new FinanceAdvancedService(db);
  const result = adv.computeInstallmentSchedule({ sample: true });
  assert.equal(result.module, 'finance');
  assert.ok(result.recordsAnalyzed >= 0);
  db.close();
});
