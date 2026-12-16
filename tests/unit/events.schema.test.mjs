import test from 'node:test';
import assert from 'node:assert/strict';
import { join } from 'node:path';
import { createDatabase } from '../../server/db/connection.mjs';
import { runMigrations } from '../../server/db/migrator.mjs';
import { EventsRepository } from '../../server/modules/events/events.repo.mjs';

test('events schema: migration applies cleanly and repository instantiates', () => {
  const db = createDatabase(':memory:');
  const result = runMigrations(db, join(process.cwd(), 'server', 'migrations'));
  assert.ok(result.applied.includes('18_events.sql'));
  const repo = new EventsRepository(db);
  assert.ok(repo.db);
  db.close();
});
