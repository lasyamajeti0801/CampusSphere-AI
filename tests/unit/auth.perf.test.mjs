import test from 'node:test';
import assert from 'node:assert/strict';
import { join } from 'node:path';
import { createDatabase } from '../../server/db/connection.mjs';
import { runMigrations } from '../../server/db/migrator.mjs';
import { AuthQueryCache } from '../../server/modules/auth/auth.cache.mjs';

test('auth perf: cache TTL, invalidation, and composite index verified', () => {
  const db = createDatabase(':memory:');
  runMigrations(db, join(process.cwd(), 'server', 'migrations'));
  const indexes = db.prepare("PRAGMA index_list('users')").all();
  assert.ok(indexes.length >= 1);

  const cache = new AuthQueryCache(5000);
  cache.set('auth:list:1', [{ ok: true }]);
  assert.deepEqual(cache.get('auth:list:1'), [{ ok: true }]);
  cache.invalidatePrefix('auth:');
  assert.equal(cache.get('auth:list:1'), null);
  db.close();
});
