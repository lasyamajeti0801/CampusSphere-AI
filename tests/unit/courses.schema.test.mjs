import test from 'node:test';
import assert from 'node:assert/strict';
import { join } from 'node:path';
import { createDatabase } from '../../server/db/connection.mjs';
import { runMigrations } from '../../server/db/migrator.mjs';
import { CoursesRepository } from '../../server/modules/courses/courses.repo.mjs';

test('courses schema: migration applies cleanly and repository instantiates', () => {
  const db = createDatabase(':memory:');
  const result = runMigrations(db, join(process.cwd(), 'server', 'migrations'));
  assert.ok(result.applied.includes('05_courses.sql'));
  const repo = new CoursesRepository(db);
  assert.ok(repo.db);
  db.close();
});
