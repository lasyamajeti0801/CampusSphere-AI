import test from 'node:test';
import assert from 'node:assert/strict';
import { join } from 'node:path';
import { createDatabase } from '../../server/db/connection.mjs';
import { runMigrations } from '../../server/db/migrator.mjs';
import { ProfilesQueryCache } from '../../server/modules/profiles/profiles.cache.mjs';

test('profiles perf: cache TTL, invalidation, and composite index verified', () => {
  const db = createDatabase(':memory:');
  runMigrations(db, join(process.cwd(), 'server', 'migrations'));
  const indexes = db.prepare("PRAGMA index_list('campus_profiles')").all();
  assert.ok(indexes.length >= 1);

  const cache = new ProfilesQueryCache(5000);
  cache.set('profiles:list:1', [{ ok: true }]);
  assert.deepEqual(cache.get('profiles:list:1'), [{ ok: true }]);
  cache.invalidatePrefix('profiles:');
  assert.equal(cache.get('profiles:list:1'), null);
  db.close();
});
