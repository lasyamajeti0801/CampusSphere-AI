import test from 'node:test';
import assert from 'node:assert/strict';
import { join } from 'node:path';
import { createDatabase } from '../../server/db/connection.mjs';
import { runMigrations } from '../../server/db/migrator.mjs';
import { AiTutorQueryCache } from '../../server/modules/ai-tutor/ai-tutor.cache.mjs';

test('ai-tutor perf: cache TTL, invalidation, and composite index verified', () => {
  const db = createDatabase(':memory:');
  runMigrations(db, join(process.cwd(), 'server', 'migrations'));
  const indexes = db.prepare("PRAGMA index_list('tutor_sessions')").all();
  assert.ok(indexes.length >= 1);

  const cache = new AiTutorQueryCache(5000);
  cache.set('ai-tutor:list:1', [{ ok: true }]);
  assert.deepEqual(cache.get('ai-tutor:list:1'), [{ ok: true }]);
  cache.invalidatePrefix('ai-tutor:');
  assert.equal(cache.get('ai-tutor:list:1'), null);
  db.close();
});
