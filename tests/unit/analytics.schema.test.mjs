import test from 'node:test';
import assert from 'node:assert/strict';
import { join } from 'node:path';
import { createDatabase } from '../../server/db/connection.mjs';
import { runMigrations } from '../../server/db/migrator.mjs';
import { AnalyticsRepository } from '../../server/modules/analytics/analytics.repo.mjs';

test('analytics schema: migration applies cleanly and repository instantiates', () => {
  const db = createDatabase(':memory:');
  const result = runMigrations(db, join(process.cwd(), 'server', 'migrations'));
  assert.ok(result.applied.includes('24_analytics.sql'));
  const repo = new AnalyticsRepository(db);
  assert.ok(repo.db);
  db.close();
});
