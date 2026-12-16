import test from 'node:test';
import assert from 'node:assert/strict';
import { join } from 'node:path';
import { createDatabase } from '../../server/db/connection.mjs';
import { runMigrations } from '../../server/db/migrator.mjs';
import { HousingRepository } from '../../server/modules/housing/housing.repo.mjs';

test('housing schema: migration applies cleanly and repository instantiates', () => {
  const db = createDatabase(':memory:');
  const result = runMigrations(db, join(process.cwd(), 'server', 'migrations'));
  assert.ok(result.applied.includes('20_housing.sql'));
  const repo = new HousingRepository(db);
  assert.ok(repo.db);
  db.close();
});
