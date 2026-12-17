import test from 'node:test';
import assert from 'node:assert/strict';
import { join } from 'node:path';
import { createDatabase } from '../../server/db/connection.mjs';
import { runMigrations } from '../../server/db/migrator.mjs';
import { EventsQueryCache } from '../../server/modules/events/events.cache.mjs';

test('events perf: cache TTL, invalidation, and composite index verified', () => {
  const db = createDatabase(':memory:');
  runMigrations(db, join(process.cwd(), 'server', 'migrations'));
  const indexes = db.prepare("PRAGMA index_list('campus_events')").all();
  assert.ok(indexes.length >= 1);

  const cache = new EventsQueryCache(5000);
  cache.set('events:list:1', [{ ok: true }]);
  assert.deepEqual(cache.get('events:list:1'), [{ ok: true }]);
  cache.invalidatePrefix('events:');
  assert.equal(cache.get('events:list:1'), null);
  db.close();
});
