import test from 'node:test';
import assert from 'node:assert/strict';
import { join } from 'node:path';
import { createDatabase } from '../../server/db/connection.mjs';
import { runMigrations } from '../../server/db/migrator.mjs';
import { ResearchAdvancedService } from '../../server/modules/research/research.advanced.mjs';

test('research advanced: summarizeLabMilestones analyzes module state', () => {
  const db = createDatabase(':memory:');
  runMigrations(db, join(process.cwd(), 'server', 'migrations'));
  const adv = new ResearchAdvancedService(db);
  const result = adv.summarizeLabMilestones({ sample: true });
  assert.equal(result.module, 'research');
  assert.ok(result.recordsAnalyzed >= 0);
  db.close();
});
