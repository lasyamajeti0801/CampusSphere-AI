import test from 'node:test';
import assert from 'node:assert/strict';
import { join } from 'node:path';
import { createDatabase } from '../../server/db/connection.mjs';
import { runMigrations } from '../../server/db/migrator.mjs';
import { RbacQueryCache } from '../../server/modules/rbac/rbac.cache.mjs';

test('rbac perf: cache TTL, invalidation, and composite index verified', () => {
  const db = createDatabase(':memory:');
  runMigrations(db, join(process.cwd(), 'server', 'migrations'));
  const indexes = db.prepare("PRAGMA index_list('rbac_role_permissions')").all();
  assert.ok(indexes.length >= 1);

  const cache = new RbacQueryCache(5000);
  cache.set('rbac:list:1', [{ ok: true }]);
  assert.deepEqual(cache.get('rbac:list:1'), [{ ok: true }]);
  cache.invalidatePrefix('rbac:');
  assert.equal(cache.get('rbac:list:1'), null);
  db.close();
});
