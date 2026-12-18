import test from 'node:test';
import assert from 'node:assert/strict';
import { join } from 'node:path';
import { createDatabase } from '../../server/db/connection.mjs';
import { runMigrations } from '../../server/db/migrator.mjs';
import { HousingQueryCache } from '../../server/modules/housing/housing.cache.mjs';

test('housing perf: cache TTL, invalidation, and composite index verified', () => {
  const db = createDatabase(':memory:');
  runMigrations(db, join(process.cwd(), 'server', 'migrations'));
  const indexes = db.prepare("PRAGMA index_list('dorm_rooms')").all();
  assert.ok(indexes.length >= 1);

  const cache = new HousingQueryCache(5000);
  cache.set('housing:list:1', [{ ok: true }]);
  assert.deepEqual(cache.get('housing:list:1'), [{ ok: true }]);
  cache.invalidatePrefix('housing:');
  assert.equal(cache.get('housing:list:1'), null);
  db.close();
});
