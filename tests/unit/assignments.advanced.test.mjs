import test from 'node:test';
import assert from 'node:assert/strict';
import { join } from 'node:path';
import { createDatabase } from '../../server/db/connection.mjs';
import { runMigrations } from '../../server/db/migrator.mjs';
import { AssignmentsAdvancedService } from '../../server/modules/assignments/assignments.advanced.mjs';

test('assignments advanced: summarizeScoreStats analyzes module state', () => {
  const db = createDatabase(':memory:');
  runMigrations(db, join(process.cwd(), 'server', 'migrations'));
  const adv = new AssignmentsAdvancedService(db);
  const result = adv.summarizeScoreStats({ sample: true });
  assert.equal(result.module, 'assignments');
  assert.ok(result.recordsAnalyzed >= 0);
  db.close();
});
