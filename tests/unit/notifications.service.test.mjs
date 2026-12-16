import test from 'node:test';
import assert from 'node:assert/strict';
import { join } from 'node:path';
import { createDatabase } from '../../server/db/connection.mjs';
import { runMigrations } from '../../server/db/migrator.mjs';
import { NotificationsService } from '../../server/modules/notifications/notifications.service.mjs';

test('notifications service: core domain workflow succeeds', () => {
  const db = createDatabase(':memory:');
  runMigrations(db, join(process.cwd(), 'server', 'migrations'));
  const service = new NotificationsService(db);
  const u = Number(db.prepare("INSERT INTO users (email, password_hash, full_name) VALUES ('n1@c.edu','x:y','N1')").run().lastInsertRowid);
  const n = service.send({ userId: u, priority: 'high', title: 'Grade Posted', message: 'CS101 grade published' });
  assert.equal(n.is_read, 0);
  assert.equal(service.markRead(n.id).is_read, 1);
  db.close();
});
