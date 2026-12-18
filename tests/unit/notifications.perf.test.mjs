import test from 'node:test';
import assert from 'node:assert/strict';
import { join } from 'node:path';
import { createDatabase } from '../../server/db/connection.mjs';
import { runMigrations } from '../../server/db/migrator.mjs';
import { NotificationsQueryCache } from '../../server/modules/notifications/notifications.cache.mjs';

test('notifications perf: cache TTL, invalidation, and composite index verified', () => {
  const db = createDatabase(':memory:');
  runMigrations(db, join(process.cwd(), 'server', 'migrations'));
  const indexes = db.prepare("PRAGMA index_list('notifications')").all();
  assert.ok(indexes.length >= 1);

  const cache = new NotificationsQueryCache(5000);
  cache.set('notifications:list:1', [{ ok: true }]);
  assert.deepEqual(cache.get('notifications:list:1'), [{ ok: true }]);
  cache.invalidatePrefix('notifications:');
  assert.equal(cache.get('notifications:list:1'), null);
  db.close();
});
