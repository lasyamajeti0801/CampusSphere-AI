import test from 'node:test';
import assert from 'node:assert/strict';
import { join } from 'node:path';
import { createDatabase } from '../../server/db/connection.mjs';
import { runMigrations } from '../../server/db/migrator.mjs';
import { AiAdvisorAdvancedService } from '../../server/modules/ai-advisor/ai-advisor.advanced.mjs';

test('ai-advisor advanced: buildMultiTermRoadmap analyzes module state', () => {
  const db = createDatabase(':memory:');
  runMigrations(db, join(process.cwd(), 'server', 'migrations'));
  const adv = new AiAdvisorAdvancedService(db);
  const result = adv.buildMultiTermRoadmap({ sample: true });
  assert.equal(result.module, 'ai-advisor');
  assert.ok(result.recordsAnalyzed >= 0);
  db.close();
});
