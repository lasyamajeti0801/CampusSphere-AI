import test from 'node:test';
import assert from 'node:assert/strict';
import { join } from 'node:path';
import { createDatabase } from '../../server/db/connection.mjs';
import { runMigrations } from '../../server/db/migrator.mjs';
import { AiTutorService } from '../../server/modules/ai-tutor/ai-tutor.service.mjs';

test('ai-tutor service: core domain workflow succeeds', () => {
  const db = createDatabase(':memory:');
  runMigrations(db, join(process.cwd(), 'server', 'migrations'));
  const service = new AiTutorService(db);
  const u = Number(db.prepare("INSERT INTO users (email, password_hash, full_name) VALUES ('tut@c.edu','x:y','Tut')").run().lastInsertRowid);
  const s = service.askTutor({ studentUserId: u, topic: 'Dynamic Programming', question: 'When does memoization apply?' });
  assert.equal(s.flashcards.length, 2);
  assert.match(s.explanation, /Dynamic Programming/);
  db.close();
});
