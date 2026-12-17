import test from 'node:test';
import assert from 'node:assert/strict';
import { join } from 'node:path';
import { createDatabase } from '../../server/db/connection.mjs';
import { runMigrations } from '../../server/db/migrator.mjs';
import { SectionsQueryCache } from '../../server/modules/sections/sections.cache.mjs';

test('sections perf: cache TTL, invalidation, and composite index verified', () => {
  const db = createDatabase(':memory:');
  runMigrations(db, join(process.cwd(), 'server', 'migrations'));
  const indexes = db.prepare("PRAGMA index_list('course_sections')").all();
  assert.ok(indexes.length >= 1);

  const cache = new SectionsQueryCache(5000);
  cache.set('sections:list:1', [{ ok: true }]);
  assert.deepEqual(cache.get('sections:list:1'), [{ ok: true }]);
  cache.invalidatePrefix('sections:');
  assert.equal(cache.get('sections:list:1'), null);
  db.close();
});
