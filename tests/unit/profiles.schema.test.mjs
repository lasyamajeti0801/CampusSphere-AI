import test from 'node:test';
import assert from 'node:assert/strict';
import { join } from 'node:path';
import { createDatabase } from '../../server/db/connection.mjs';
import { runMigrations } from '../../server/db/migrator.mjs';
import { ProfilesRepository } from '../../server/modules/profiles/profiles.repo.mjs';

test('profiles schema: migration applies cleanly and repository instantiates', () => {
  const db = createDatabase(':memory:');
  const result = runMigrations(db, join(process.cwd(), 'server', 'migrations'));
  assert.ok(result.applied.includes('03_profiles.sql'));
  const repo = new ProfilesRepository(db);
  assert.ok(repo.db);
  db.close();
});
