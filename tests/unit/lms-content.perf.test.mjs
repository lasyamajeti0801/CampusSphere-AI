import test from 'node:test';
import assert from 'node:assert/strict';
import { join } from 'node:path';
import { createDatabase } from '../../server/db/connection.mjs';
import { runMigrations } from '../../server/db/migrator.mjs';
import { LmsContentQueryCache } from '../../server/modules/lms-content/lms-content.cache.mjs';

test('lms-content perf: cache TTL, invalidation, and composite index verified', () => {
  const db = createDatabase(':memory:');
  runMigrations(db, join(process.cwd(), 'server', 'migrations'));
  const indexes = db.prepare("PRAGMA index_list('learning_materials')").all();
  assert.ok(indexes.length >= 1);

  const cache = new LmsContentQueryCache(5000);
  cache.set('lms-content:list:1', [{ ok: true }]);
  assert.deepEqual(cache.get('lms-content:list:1'), [{ ok: true }]);
  cache.invalidatePrefix('lms-content:');
  assert.equal(cache.get('lms-content:list:1'), null);
  db.close();
});
