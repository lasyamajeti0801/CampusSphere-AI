import test from 'node:test';
import assert from 'node:assert/strict';
import { join } from 'node:path';
import { createDatabase } from '../../server/db/connection.mjs';
import { runMigrations } from '../../server/db/migrator.mjs';
import { AiTutorAdvancedService } from '../../server/modules/ai-tutor/ai-tutor.advanced.mjs';

test('ai-tutor advanced: scheduleReviewCards analyzes module state', () => {
  const db = createDatabase(':memory:');
  runMigrations(db, join(process.cwd(), 'server', 'migrations'));
  const adv = new AiTutorAdvancedService(db);
  const result = adv.scheduleReviewCards({ sample: true });
  assert.equal(result.module, 'ai-tutor');
  assert.ok(result.recordsAnalyzed >= 0);
  db.close();
});
