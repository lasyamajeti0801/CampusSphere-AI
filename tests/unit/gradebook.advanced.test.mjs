import test from 'node:test';
import assert from 'node:assert/strict';
import { join } from 'node:path';
import { createDatabase } from '../../server/db/connection.mjs';
import { runMigrations } from '../../server/db/migrator.mjs';
import { GradebookAdvancedService } from '../../server/modules/gradebook/gradebook.advanced.mjs';

test('gradebook advanced: simulateProjectedGpa analyzes module state', () => {
  const db = createDatabase(':memory:');
  runMigrations(db, join(process.cwd(), 'server', 'migrations'));
  const adv = new GradebookAdvancedService(db);
  const result = adv.simulateProjectedGpa({ sample: true });
  assert.equal(result.module, 'gradebook');
  assert.ok(result.recordsAnalyzed >= 0);
  db.close();
});
