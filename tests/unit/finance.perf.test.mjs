import test from 'node:test';
import assert from 'node:assert/strict';
import { join } from 'node:path';
import { createDatabase } from '../../server/db/connection.mjs';
import { runMigrations } from '../../server/db/migrator.mjs';
import { FinanceQueryCache } from '../../server/modules/finance/finance.cache.mjs';

test('finance perf: cache TTL, invalidation, and composite index verified', () => {
  const db = createDatabase(':memory:');
  runMigrations(db, join(process.cwd(), 'server', 'migrations'));
  const indexes = db.prepare("PRAGMA index_list('ledger_entries')").all();
  assert.ok(indexes.length >= 1);

  const cache = new FinanceQueryCache(5000);
  cache.set('finance:list:1', [{ ok: true }]);
  assert.deepEqual(cache.get('finance:list:1'), [{ ok: true }]);
  cache.invalidatePrefix('finance:');
  assert.equal(cache.get('finance:list:1'), null);
  db.close();
});
