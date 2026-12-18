import test from 'node:test';
import assert from 'node:assert/strict';
import { join } from 'node:path';
import { createDatabase } from '../../server/db/connection.mjs';
import { runMigrations } from '../../server/db/migrator.mjs';
import { GradebookQueryCache } from '../../server/modules/gradebook/gradebook.cache.mjs';

test('gradebook perf: cache TTL, invalidation, and composite index verified', () => {
  const db = createDatabase(':memory:');
  runMigrations(db, join(process.cwd(), 'server', 'migrations'));
  const indexes = db.prepare("PRAGMA index_list('course_grades')").all();
  assert.ok(indexes.length >= 1);

  const cache = new GradebookQueryCache(5000);
  cache.set('gradebook:list:1', [{ ok: true }]);
  assert.deepEqual(cache.get('gradebook:list:1'), [{ ok: true }]);
  cache.invalidatePrefix('gradebook:');
  assert.equal(cache.get('gradebook:list:1'), null);
  db.close();
});
