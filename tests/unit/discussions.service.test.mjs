import test from 'node:test';
import assert from 'node:assert/strict';
import { join } from 'node:path';
import { createDatabase } from '../../server/db/connection.mjs';
import { runMigrations } from '../../server/db/migrator.mjs';
import { DiscussionsService } from '../../server/modules/discussions/discussions.service.mjs';

test('discussions service: core domain workflow succeeds', () => {
  const db = createDatabase(':memory:');
  runMigrations(db, join(process.cwd(), 'server', 'migrations'));
  const service = new DiscussionsService(db);
  const u = Number(db.prepare("INSERT INTO users (email, password_hash, full_name) VALUES ('disc@c.edu','x:y','Disc')").run().lastInsertRowid);
  const th = service.createThread({ authorUserId: u, title: 'Exam 1 Scope', body: 'Does it cover trees?' });
  const rep = service.addReply({ threadId: th.id, authorUserId: u, body: 'Yes, chapters 1-4.' });
  const end = service.endorseReply(rep.id);
  assert.equal(end.is_endorsed, 1);
  db.close();
});
