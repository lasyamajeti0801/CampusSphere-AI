import test from 'node:test';
import assert from 'node:assert/strict';
import { join } from 'node:path';
import { createDatabase } from '../../server/db/connection.mjs';
import { runMigrations } from '../../server/db/migrator.mjs';
import { CalendarRepository } from '../../server/modules/calendar/calendar.repo.mjs';

test('calendar schema: migration applies cleanly and repository instantiates', () => {
  const db = createDatabase(':memory:');
  const result = runMigrations(db, join(process.cwd(), 'server', 'migrations'));
  assert.ok(result.applied.includes('17_calendar.sql'));
  const repo = new CalendarRepository(db);
  assert.ok(repo.db);
  db.close();
});
