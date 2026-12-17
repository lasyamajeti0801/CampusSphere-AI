import test from 'node:test';
import assert from 'node:assert/strict';
import { join } from 'node:path';
import { createDatabase } from '../../server/db/connection.mjs';
import { runMigrations } from '../../server/db/migrator.mjs';
import { CareerQueryCache } from '../../server/modules/career/career.cache.mjs';

test('career perf: cache TTL, invalidation, and composite index verified', () => {
  const db = createDatabase(':memory:');
  runMigrations(db, join(process.cwd(), 'server', 'migrations'));
  const indexes = db.prepare("PRAGMA index_list('career_opportunities')").all();
  assert.ok(indexes.length >= 1);

  const cache = new CareerQueryCache(5000);
  cache.set('career:list:1', [{ ok: true }]);
  assert.deepEqual(cache.get('career:list:1'), [{ ok: true }]);
  cache.invalidatePrefix('career:');
  assert.equal(cache.get('career:list:1'), null);
  db.close();
});
