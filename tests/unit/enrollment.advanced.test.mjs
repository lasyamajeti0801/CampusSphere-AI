import test from 'node:test';
import assert from 'node:assert/strict';
import { join } from 'node:path';
import { createDatabase } from '../../server/db/connection.mjs';
import { runMigrations } from '../../server/db/migrator.mjs';
import { EnrollmentAdvancedService } from '../../server/modules/enrollment/enrollment.advanced.mjs';

test('enrollment advanced: forecastWaitlistDemand analyzes module state', () => {
  const db = createDatabase(':memory:');
  runMigrations(db, join(process.cwd(), 'server', 'migrations'));
  const adv = new EnrollmentAdvancedService(db);
  const result = adv.forecastWaitlistDemand({ sample: true });
  assert.equal(result.module, 'enrollment');
  assert.ok(result.recordsAnalyzed >= 0);
  db.close();
});
