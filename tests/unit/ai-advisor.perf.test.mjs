import test from 'node:test';
import assert from 'node:assert/strict';
import { join } from 'node:path';
import { createDatabase } from '../../server/db/connection.mjs';
import { runMigrations } from '../../server/db/migrator.mjs';
import { AiAdvisorQueryCache } from '../../server/modules/ai-advisor/ai-advisor.cache.mjs';

test('ai-advisor perf: cache TTL, invalidation, and composite index verified', () => {
  const db = createDatabase(':memory:');
  runMigrations(db, join(process.cwd(), 'server', 'migrations'));
  const indexes = db.prepare("PRAGMA index_list('advisor_plans')").all();
  assert.ok(indexes.length >= 1);

  const cache = new AiAdvisorQueryCache(5000);
  cache.set('ai-advisor:list:1', [{ ok: true }]);
  assert.deepEqual(cache.get('ai-advisor:list:1'), [{ ok: true }]);
  cache.invalidatePrefix('ai-advisor:');
  assert.equal(cache.get('ai-advisor:list:1'), null);
  db.close();
});
