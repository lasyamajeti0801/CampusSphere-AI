import test from 'node:test';
import assert from 'node:assert/strict';
import { join } from 'node:path';
import { createDatabase } from '../../server/db/connection.mjs';
import { runMigrations } from '../../server/db/migrator.mjs';
import { FinanceRepository } from '../../server/modules/finance/finance.repo.mjs';

test('finance schema: migration applies cleanly and repository instantiates', () => {
  const db = createDatabase(':memory:');
  const result = runMigrations(db, join(process.cwd(), 'server', 'migrations'));
  assert.ok(result.applied.includes('21_finance.sql'));
  const repo = new FinanceRepository(db);
  assert.ok(repo.db);
  db.close();
});
