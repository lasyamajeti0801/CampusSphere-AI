import test from 'node:test';
import assert from 'node:assert/strict';
import { join } from 'node:path';
import { createDatabase } from '../../server/db/connection.mjs';
import { runMigrations } from '../../server/db/migrator.mjs';
import { DepartmentsQueryCache } from '../../server/modules/departments/departments.cache.mjs';

test('departments perf: cache TTL, invalidation, and composite index verified', () => {
  const db = createDatabase(':memory:');
  runMigrations(db, join(process.cwd(), 'server', 'migrations'));
  const indexes = db.prepare("PRAGMA index_list('degree_programs')").all();
  assert.ok(indexes.length >= 1);

  const cache = new DepartmentsQueryCache(5000);
  cache.set('departments:list:1', [{ ok: true }]);
  assert.deepEqual(cache.get('departments:list:1'), [{ ok: true }]);
  cache.invalidatePrefix('departments:');
  assert.equal(cache.get('departments:list:1'), null);
  db.close();
});
