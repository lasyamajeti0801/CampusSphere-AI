import test from 'node:test';
import assert from 'node:assert/strict';
import { join } from 'node:path';
import { createDatabase } from '../../server/db/connection.mjs';
import { runMigrations } from '../../server/db/migrator.mjs';
import { SectionsRepository } from '../../server/modules/sections/sections.repo.mjs';

test('sections schema: migration applies cleanly and repository instantiates', () => {
  const db = createDatabase(':memory:');
  const result = runMigrations(db, join(process.cwd(), 'server', 'migrations'));
  assert.ok(result.applied.includes('06_sections.sql'));
  const repo = new SectionsRepository(db);
  assert.ok(repo.db);
  db.close();
});
