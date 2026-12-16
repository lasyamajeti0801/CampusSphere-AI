import test from 'node:test';
import assert from 'node:assert/strict';
import { join } from 'node:path';
import { createDatabase } from '../../server/db/connection.mjs';
import { runMigrations } from '../../server/db/migrator.mjs';
import { ProfilesService } from '../../server/modules/profiles/profiles.service.mjs';

test('profiles service: core domain workflow succeeds', () => {
  const db = createDatabase(':memory:');
  runMigrations(db, join(process.cwd(), 'server', 'migrations'));
  const service = new ProfilesService(db);
  const u = db.prepare("INSERT INTO users (email, password_hash, full_name, role) VALUES ('p1@campus.edu', 'x:y', 'Priya Nair', 'student')").run();
  const profile = service.upsertProfile({ userId: Number(u.lastInsertRowid), displayName: 'Priya Nair', classification: 'undergraduate', cohortYear: 2028, majorOrTitle: 'Computer Science', skills: ['Python', 'ML'] });
  assert.equal(profile.skills.length, 2);
  assert.equal(service.search({ q: 'Computer' }).length, 1);
  db.close();
});
