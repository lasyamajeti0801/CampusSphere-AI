import test from 'node:test';
import assert from 'node:assert/strict';
import { join } from 'node:path';
import { createDatabase } from '../../server/db/connection.mjs';
import { runMigrations } from '../../server/db/migrator.mjs';
import { NotificationsRepository } from '../../server/modules/notifications/notifications.repo.mjs';

test('notifications schema: migration applies cleanly and repository instantiates', () => {
  const db = createDatabase(':memory:');
  const result = runMigrations(db, join(process.cwd(), 'server', 'migrations'));
  assert.ok(result.applied.includes('16_notifications.sql'));
  const repo = new NotificationsRepository(db);
  assert.ok(repo.db);
  db.close();
});
