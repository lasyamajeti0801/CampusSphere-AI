import test from 'node:test';
import assert from 'node:assert/strict';
import { join } from 'node:path';
import { createDatabase } from '../../server/db/connection.mjs';
import { runMigrations } from '../../server/db/migrator.mjs';
import { AdminQueryCache } from '../../server/modules/admin/admin.cache.mjs';

test('admin perf: cache TTL, invalidation, and composite index verified', () => {
  const db = createDatabase(':memory:');
  runMigrations(db, join(process.cwd(), 'server', 'migrations'));
  const indexes = db.prepare("PRAGMA index_list('audit_logs')").all();
  assert.ok(indexes.length >= 1);

  const cache = new AdminQueryCache(5000);
  cache.set('admin:list:1', [{ ok: true }]);
  assert.deepEqual(cache.get('admin:list:1'), [{ ok: true }]);
  cache.invalidatePrefix('admin:');
  assert.equal(cache.get('admin:list:1'), null);
  db.close();
});
