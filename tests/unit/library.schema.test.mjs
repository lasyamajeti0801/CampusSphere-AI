import test from 'node:test';
import assert from 'node:assert/strict';
import { join } from 'node:path';
import { createDatabase } from '../../server/db/connection.mjs';
import { runMigrations } from '../../server/db/migrator.mjs';
import { LibraryRepository } from '../../server/modules/library/library.repo.mjs';

test('library schema: migration applies cleanly and repository instantiates', () => {
  const db = createDatabase(':memory:');
  const result = runMigrations(db, join(process.cwd(), 'server', 'migrations'));
  assert.ok(result.applied.includes('19_library.sql'));
  const repo = new LibraryRepository(db);
  assert.ok(repo.db);
  db.close();
});
