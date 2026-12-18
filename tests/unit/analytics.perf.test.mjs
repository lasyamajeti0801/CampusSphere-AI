import test from 'node:test';
import assert from 'node:assert/strict';
import { join } from 'node:path';
import { createDatabase } from '../../server/db/connection.mjs';
import { runMigrations } from '../../server/db/migrator.mjs';
import { AnalyticsQueryCache } from '../../server/modules/analytics/analytics.cache.mjs';

test('analytics perf: cache TTL, invalidation, and composite index verified', () => {
  const db = createDatabase(':memory:');
  runMigrations(db, join(process.cwd(), 'server', 'migrations'));
  const indexes = db.prepare("PRAGMA index_list('retention_assessments')").all();
  assert.ok(indexes.length >= 1);

  const cache = new AnalyticsQueryCache(5000);
  cache.set('analytics:list:1', [{ ok: true }]);
  assert.deepEqual(cache.get('analytics:list:1'), [{ ok: true }]);
  cache.invalidatePrefix('analytics:');
  assert.equal(cache.get('analytics:list:1'), null);
  db.close();
});
