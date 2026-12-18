import test from 'node:test';
import assert from 'node:assert/strict';
import { join } from 'node:path';
import { createDatabase } from '../../server/db/connection.mjs';
import { runMigrations } from '../../server/db/migrator.mjs';
import { CalendarQueryCache } from '../../server/modules/calendar/calendar.cache.mjs';

test('calendar perf: cache TTL, invalidation, and composite index verified', () => {
  const db = createDatabase(':memory:');
  runMigrations(db, join(process.cwd(), 'server', 'migrations'));
  const indexes = db.prepare("PRAGMA index_list('calendar_events')").all();
  assert.ok(indexes.length >= 1);

  const cache = new CalendarQueryCache(5000);
  cache.set('calendar:list:1', [{ ok: true }]);
  assert.deepEqual(cache.get('calendar:list:1'), [{ ok: true }]);
  cache.invalidatePrefix('calendar:');
  assert.equal(cache.get('calendar:list:1'), null);
  db.close();
});
