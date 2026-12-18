import test from 'node:test';
import assert from 'node:assert/strict';
import { join } from 'node:path';
import { createDatabase } from '../../server/db/connection.mjs';
import { runMigrations } from '../../server/db/migrator.mjs';
import { DiscussionsAdvancedService } from '../../server/modules/discussions/discussions.advanced.mjs';

test('discussions advanced: triageUnresolvedThreads analyzes module state', () => {
  const db = createDatabase(':memory:');
  runMigrations(db, join(process.cwd(), 'server', 'migrations'));
  const adv = new DiscussionsAdvancedService(db);
  const result = adv.triageUnresolvedThreads({ sample: true });
  assert.equal(result.module, 'discussions');
  assert.ok(result.recordsAnalyzed >= 0);
  db.close();
});
