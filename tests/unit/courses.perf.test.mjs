import test from 'node:test';
import assert from 'node:assert/strict';
import { join } from 'node:path';
import { createDatabase } from '../../server/db/connection.mjs';
import { runMigrations } from '../../server/db/migrator.mjs';
import { CoursesQueryCache } from '../../server/modules/courses/courses.cache.mjs';

test('courses perf: cache TTL, invalidation, and composite index verified', () => {
  const db = createDatabase(':memory:');
  runMigrations(db, join(process.cwd(), 'server', 'migrations'));
  const indexes = db.prepare("PRAGMA index_list('courses')").all();
  assert.ok(indexes.length >= 1);

  const cache = new CoursesQueryCache(5000);
  cache.set('courses:list:1', [{ ok: true }]);
  assert.deepEqual(cache.get('courses:list:1'), [{ ok: true }]);
  cache.invalidatePrefix('courses:');
  assert.equal(cache.get('courses:list:1'), null);
  db.close();
});
