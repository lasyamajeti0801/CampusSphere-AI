import test from 'node:test';
import assert from 'node:assert/strict';
import { join } from 'node:path';
import { createDatabase } from '../../server/db/connection.mjs';
import { runMigrations } from '../../server/db/migrator.mjs';
import { CalendarService } from '../../server/modules/calendar/calendar.service.mjs';

test('calendar service: core domain workflow succeeds', () => {
  const db = createDatabase(':memory:');
  runMigrations(db, join(process.cwd(), 'server', 'migrations'));
  const service = new CalendarService(db);
  const ev = service.createEvent({ title: 'Midterm Exam', eventType: 'exam', startsAt: '2026-10-15T09:00:00Z', endsAt: '2026-10-15T11:00:00Z', location: 'Hall A' });
  assert.equal(ev.event_type, 'exam');
  assert.match(service.exportIcal(), /BEGIN:VCALENDAR/);
  db.close();
});
