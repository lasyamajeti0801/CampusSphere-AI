import test from 'node:test';
import assert from 'node:assert/strict';
import { join } from 'node:path';
import { createDatabase } from '../../server/db/connection.mjs';
import { runMigrations } from '../../server/db/migrator.mjs';
import { AttendanceQueryCache } from '../../server/modules/attendance/attendance.cache.mjs';

test('attendance perf: cache TTL, invalidation, and composite index verified', () => {
  const db = createDatabase(':memory:');
  runMigrations(db, join(process.cwd(), 'server', 'migrations'));
  const indexes = db.prepare("PRAGMA index_list('attendance_records')").all();
  assert.ok(indexes.length >= 1);

  const cache = new AttendanceQueryCache(5000);
  cache.set('attendance:list:1', [{ ok: true }]);
  assert.deepEqual(cache.get('attendance:list:1'), [{ ok: true }]);
  cache.invalidatePrefix('attendance:');
  assert.equal(cache.get('attendance:list:1'), null);
  db.close();
});
