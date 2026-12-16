import test from 'node:test';
import assert from 'node:assert/strict';
import { join } from 'node:path';
import { createDatabase } from '../../server/db/connection.mjs';
import { runMigrations } from '../../server/db/migrator.mjs';
import { EventsService } from '../../server/modules/events/events.service.mjs';

test('events service: core domain workflow succeeds', () => {
  const db = createDatabase(':memory:');
  runMigrations(db, join(process.cwd(), 'server', 'migrations'));
  const service = new EventsService(db);
  const u = Number(db.prepare("INSERT INTO users (email, password_hash, full_name) VALUES ('ev@c.edu','x:y','Ev')").run().lastInsertRowid);
  const club = service.createClub({ name: 'AI Society', category: 'tech' });
  const ev = service.createEvent({ clubId: club.id, title: 'AI Hackathon', location: 'Union', eventDate: '2026-11-05', capacity: 1 });
  const rsvp = service.rsvp({ eventId: ev.id, userId: u });
  assert.ok(rsvp.pass_code);
  db.close();
});
