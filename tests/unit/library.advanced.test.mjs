import test from 'node:test';
import assert from 'node:assert/strict';
import { join } from 'node:path';
import { createDatabase } from '../../server/db/connection.mjs';
import { runMigrations } from '../../server/db/migrator.mjs';
import { LibraryAdvancedService } from '../../server/modules/library/library.advanced.mjs';

test('library advanced: findLowStockItems analyzes module state', () => {
  const db = createDatabase(':memory:');
  runMigrations(db, join(process.cwd(), 'server', 'migrations'));
  const adv = new LibraryAdvancedService(db);
  const result = adv.findLowStockItems({ sample: true });
  assert.equal(result.module, 'library');
  assert.ok(result.recordsAnalyzed >= 0);
  db.close();
});
