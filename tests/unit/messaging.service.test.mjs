import test from 'node:test';
import assert from 'node:assert/strict';
import { join } from 'node:path';
import { createDatabase } from '../../server/db/connection.mjs';
import { runMigrations } from '../../server/db/migrator.mjs';
import { MessagingService } from '../../server/modules/messaging/messaging.service.mjs';

test('messaging service: core domain workflow succeeds', () => {
  const db = createDatabase(':memory:');
  runMigrations(db, join(process.cwd(), 'server', 'migrations'));
  const service = new MessagingService(db);
  const u1 = Number(db.prepare("INSERT INTO users (email, password_hash, full_name) VALUES ('m1@c.edu','x:y','M1')").run().lastInsertRowid);
  const u2 = Number(db.prepare("INSERT INTO users (email, password_hash, full_name) VALUES ('m2@c.edu','x:y','M2')").run().lastInsertRowid);
  const msg = service.sendMessage({ senderUserId: u1, recipientUserId: u2, subject: 'Lab', body: 'Meet at 2pm' });
  assert.ok(msg.id);
  assert.ok(service.markRead(msg.id).read_at);
  db.close();
});
