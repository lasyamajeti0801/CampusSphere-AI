import test from 'node:test';
import assert from 'node:assert/strict';
import { join } from 'node:path';
import { createDatabase } from '../../server/db/connection.mjs';
import { runMigrations } from '../../server/db/migrator.mjs';
import { AnalyticsAdvancedService } from '../../server/modules/analytics/analytics.advanced.mjs';

test('analytics advanced: rankHighRiskCohort analyzes module state', () => {
  const db = createDatabase(':memory:');
  runMigrations(db, join(process.cwd(), 'server', 'migrations'));
  const adv = new AnalyticsAdvancedService(db);
  const result = adv.rankHighRiskCohort({ sample: true });
  assert.equal(result.module, 'analytics');
  assert.ok(result.recordsAnalyzed >= 0);
  db.close();
});
