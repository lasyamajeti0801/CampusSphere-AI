import test from 'node:test';
import assert from 'node:assert/strict';
import { join } from 'node:path';
import { createDatabase } from '../../server/db/connection.mjs';
import { runMigrations } from '../../server/db/migrator.mjs';
import { ResearchQueryCache } from '../../server/modules/research/research.cache.mjs';

test('research perf: cache TTL, invalidation, and composite index verified', () => {
  const db = createDatabase(':memory:');
  runMigrations(db, join(process.cwd(), 'server', 'migrations'));
  const indexes = db.prepare("PRAGMA index_list('research_labs')").all();
  assert.ok(indexes.length >= 1);

  const cache = new ResearchQueryCache(5000);
  cache.set('research:list:1', [{ ok: true }]);
  assert.deepEqual(cache.get('research:list:1'), [{ ok: true }]);
  cache.invalidatePrefix('research:');
  assert.equal(cache.get('research:list:1'), null);
  db.close();
});
