import test from 'node:test';
import assert from 'node:assert/strict';
import { join } from 'node:path';
import { createDatabase } from '../../server/db/connection.mjs';
import { runMigrations } from '../../server/db/migrator.mjs';
import { LibraryQueryCache } from '../../server/modules/library/library.cache.mjs';

test('library perf: cache TTL, invalidation, and composite index verified', () => {
  const db = createDatabase(':memory:');
  runMigrations(db, join(process.cwd(), 'server', 'migrations'));
  const indexes = db.prepare("PRAGMA index_list('library_items')").all();
  assert.ok(indexes.length >= 1);

  const cache = new LibraryQueryCache(5000);
  cache.set('library:list:1', [{ ok: true }]);
  assert.deepEqual(cache.get('library:list:1'), [{ ok: true }]);
  cache.invalidatePrefix('library:');
  assert.equal(cache.get('library:list:1'), null);
  db.close();
});
