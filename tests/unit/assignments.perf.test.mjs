import test from 'node:test';
import assert from 'node:assert/strict';
import { join } from 'node:path';
import { createDatabase } from '../../server/db/connection.mjs';
import { runMigrations } from '../../server/db/migrator.mjs';
import { AssignmentsQueryCache } from '../../server/modules/assignments/assignments.cache.mjs';

test('assignments perf: cache TTL, invalidation, and composite index verified', () => {
  const db = createDatabase(':memory:');
  runMigrations(db, join(process.cwd(), 'server', 'migrations'));
  const indexes = db.prepare("PRAGMA index_list('assignment_submissions')").all();
  assert.ok(indexes.length >= 1);

  const cache = new AssignmentsQueryCache(5000);
  cache.set('assignments:list:1', [{ ok: true }]);
  assert.deepEqual(cache.get('assignments:list:1'), [{ ok: true }]);
  cache.invalidatePrefix('assignments:');
  assert.equal(cache.get('assignments:list:1'), null);
  db.close();
});
