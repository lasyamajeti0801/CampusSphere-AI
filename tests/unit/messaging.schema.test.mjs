import test from 'node:test';
import assert from 'node:assert/strict';
import { join } from 'node:path';
import { createDatabase } from '../../server/db/connection.mjs';
import { runMigrations } from '../../server/db/migrator.mjs';
import { MessagingRepository } from '../../server/modules/messaging/messaging.repo.mjs';

test('messaging schema: migration applies cleanly and repository instantiates', () => {
  const db = createDatabase(':memory:');
  const result = runMigrations(db, join(process.cwd(), 'server', 'migrations'));
  assert.ok(result.applied.includes('15_messaging.sql'));
  const repo = new MessagingRepository(db);
  assert.ok(repo.db);
  db.close();
});
