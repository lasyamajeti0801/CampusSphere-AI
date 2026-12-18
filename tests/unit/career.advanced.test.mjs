import test from 'node:test';
import assert from 'node:assert/strict';
import { join } from 'node:path';
import { createDatabase } from '../../server/db/connection.mjs';
import { runMigrations } from '../../server/db/migrator.mjs';
import { CareerAdvancedService } from '../../server/modules/career/career.advanced.mjs';

test('career advanced: identifyMissingSkills analyzes module state', () => {
  const db = createDatabase(':memory:');
  runMigrations(db, join(process.cwd(), 'server', 'migrations'));
  const adv = new CareerAdvancedService(db);
  const result = adv.identifyMissingSkills({ sample: true });
  assert.equal(result.module, 'career');
  assert.ok(result.recordsAnalyzed >= 0);
  db.close();
});
