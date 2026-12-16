import test from 'node:test';
import assert from 'node:assert/strict';
import { join } from 'node:path';
import { createDatabase } from '../../server/db/connection.mjs';
import { runMigrations } from '../../server/db/migrator.mjs';
import { LmsContentRepository } from '../../server/modules/lms-content/lms-content.repo.mjs';

test('lms-content schema: migration applies cleanly and repository instantiates', () => {
  const db = createDatabase(':memory:');
  const result = runMigrations(db, join(process.cwd(), 'server', 'migrations'));
  assert.ok(result.applied.includes('13_lms-content.sql'));
  const repo = new LmsContentRepository(db);
  assert.ok(repo.db);
  db.close();
});
