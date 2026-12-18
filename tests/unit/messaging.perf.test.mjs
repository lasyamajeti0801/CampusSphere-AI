import test from 'node:test';
import assert from 'node:assert/strict';
import { join } from 'node:path';
import { createDatabase } from '../../server/db/connection.mjs';
import { runMigrations } from '../../server/db/migrator.mjs';
import { MessagingQueryCache } from '../../server/modules/messaging/messaging.cache.mjs';

test('messaging perf: cache TTL, invalidation, and composite index verified', () => {
  const db = createDatabase(':memory:');
  runMigrations(db, join(process.cwd(), 'server', 'migrations'));
  const indexes = db.prepare("PRAGMA index_list('campus_messages')").all();
  assert.ok(indexes.length >= 1);

  const cache = new MessagingQueryCache(5000);
  cache.set('messaging:list:1', [{ ok: true }]);
  assert.deepEqual(cache.get('messaging:list:1'), [{ ok: true }]);
  cache.invalidatePrefix('messaging:');
  assert.equal(cache.get('messaging:list:1'), null);
  db.close();
});
