import test from 'node:test';
import assert from 'node:assert/strict';
import { join } from 'node:path';
import { createDatabase } from '../../server/db/connection.mjs';
import { runMigrations } from '../../server/db/migrator.mjs';
import { ResearchRepository } from '../../server/modules/research/research.repo.mjs';

test('research schema: migration applies cleanly and repository instantiates', () => {
  const db = createDatabase(':memory:');
  const result = runMigrations(db, join(process.cwd(), 'server', 'migrations'));
  assert.ok(result.applied.includes('23_research.sql'));
  const repo = new ResearchRepository(db);
  assert.ok(repo.db);
  db.close();
});
