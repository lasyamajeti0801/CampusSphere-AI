import test from 'node:test';
import assert from 'node:assert/strict';
import { join } from 'node:path';
import { createDatabase } from '../../server/db/connection.mjs';
import { runMigrations } from '../../server/db/migrator.mjs';
import { AiTutorRepository } from '../../server/modules/ai-tutor/ai-tutor.repo.mjs';

test('ai-tutor schema: migration applies cleanly and repository instantiates', () => {
  const db = createDatabase(':memory:');
  const result = runMigrations(db, join(process.cwd(), 'server', 'migrations'));
  assert.ok(result.applied.includes('12_ai-tutor.sql'));
  const repo = new AiTutorRepository(db);
  assert.ok(repo.db);
  db.close();
});
