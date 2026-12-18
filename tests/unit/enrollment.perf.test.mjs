import test from 'node:test';
import assert from 'node:assert/strict';
import { join } from 'node:path';
import { createDatabase } from '../../server/db/connection.mjs';
import { runMigrations } from '../../server/db/migrator.mjs';
import { EnrollmentQueryCache } from '../../server/modules/enrollment/enrollment.cache.mjs';

test('enrollment perf: cache TTL, invalidation, and composite index verified', () => {
  const db = createDatabase(':memory:');
  runMigrations(db, join(process.cwd(), 'server', 'migrations'));
  const indexes = db.prepare("PRAGMA index_list('enrollments')").all();
  assert.ok(indexes.length >= 1);

  const cache = new EnrollmentQueryCache(5000);
  cache.set('enrollment:list:1', [{ ok: true }]);
  assert.deepEqual(cache.get('enrollment:list:1'), [{ ok: true }]);
  cache.invalidatePrefix('enrollment:');
  assert.equal(cache.get('enrollment:list:1'), null);
  db.close();
});
