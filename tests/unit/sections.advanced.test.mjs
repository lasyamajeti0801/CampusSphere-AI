import test from 'node:test';
import assert from 'node:assert/strict';
import { join } from 'node:path';
import { createDatabase } from '../../server/db/connection.mjs';
import { runMigrations } from '../../server/db/migrator.mjs';
import { SectionsAdvancedService } from '../../server/modules/sections/sections.advanced.mjs';

test('sections advanced: computeRoomUtilization analyzes module state', () => {
  const db = createDatabase(':memory:');
  runMigrations(db, join(process.cwd(), 'server', 'migrations'));
  const adv = new SectionsAdvancedService(db);
  const result = adv.computeRoomUtilization({ sample: true });
  assert.equal(result.module, 'sections');
  assert.ok(result.recordsAnalyzed >= 0);
  db.close();
});
