import test from 'node:test';
import assert from 'node:assert/strict';
import { join } from 'node:path';
import { createDatabase } from '../../server/db/connection.mjs';
import { runMigrations } from '../../server/db/migrator.mjs';
import { DiscussionsRepository } from '../../server/modules/discussions/discussions.repo.mjs';

test('discussions schema: migration applies cleanly and repository instantiates', () => {
  const db = createDatabase(':memory:');
  const result = runMigrations(db, join(process.cwd(), 'server', 'migrations'));
  assert.ok(result.applied.includes('14_discussions.sql'));
  const repo = new DiscussionsRepository(db);
  assert.ok(repo.db);
  db.close();
});
