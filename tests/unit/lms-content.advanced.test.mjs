import test from 'node:test';
import assert from 'node:assert/strict';
import { join } from 'node:path';
import { createDatabase } from '../../server/db/connection.mjs';
import { runMigrations } from '../../server/db/migrator.mjs';
import { LmsContentAdvancedService } from '../../server/modules/lms-content/lms-content.advanced.mjs';

test('lms-content advanced: estimateRemainingStudyMinutes analyzes module state', () => {
  const db = createDatabase(':memory:');
  runMigrations(db, join(process.cwd(), 'server', 'migrations'));
  const adv = new LmsContentAdvancedService(db);
  const result = adv.estimateRemainingStudyMinutes({ sample: true });
  assert.equal(result.module, 'lms-content');
  assert.ok(result.recordsAnalyzed >= 0);
  db.close();
});
