import test from 'node:test';
import assert from 'node:assert/strict';
import { join } from 'node:path';
import { createDatabase } from '../../server/db/connection.mjs';
import { runMigrations } from '../../server/db/migrator.mjs';
import { AiAdvisorRepository } from '../../server/modules/ai-advisor/ai-advisor.repo.mjs';

test('ai-advisor schema: migration applies cleanly and repository instantiates', () => {
  const db = createDatabase(':memory:');
  const result = runMigrations(db, join(process.cwd(), 'server', 'migrations'));
  assert.ok(result.applied.includes('11_ai-advisor.sql'));
  const repo = new AiAdvisorRepository(db);
  assert.ok(repo.db);
  db.close();
});
