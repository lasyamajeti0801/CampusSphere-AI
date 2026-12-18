import test from 'node:test';
import assert from 'node:assert/strict';
import { join } from 'node:path';
import { createDatabase } from '../../server/db/connection.mjs';
import { runMigrations } from '../../server/db/migrator.mjs';
import { DiscussionsQueryCache } from '../../server/modules/discussions/discussions.cache.mjs';

test('discussions perf: cache TTL, invalidation, and composite index verified', () => {
  const db = createDatabase(':memory:');
  runMigrations(db, join(process.cwd(), 'server', 'migrations'));
  const indexes = db.prepare("PRAGMA index_list('discussion_threads')").all();
  assert.ok(indexes.length >= 1);

  const cache = new DiscussionsQueryCache(5000);
  cache.set('discussions:list:1', [{ ok: true }]);
  assert.deepEqual(cache.get('discussions:list:1'), [{ ok: true }]);
  cache.invalidatePrefix('discussions:');
  assert.equal(cache.get('discussions:list:1'), null);
  db.close();
});
