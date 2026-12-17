import test from 'node:test';
import assert from 'node:assert/strict';
import { join } from 'node:path';
import { createDatabase } from '../../server/db/connection.mjs';
import { runMigrations } from '../../server/db/migrator.mjs';
import { HousingAdvancedService } from '../../server/modules/housing/housing.advanced.mjs';

test('housing advanced: computeBuildingOccupancy analyzes module state', () => {
  const db = createDatabase(':memory:');
  runMigrations(db, join(process.cwd(), 'server', 'migrations'));
  const adv = new HousingAdvancedService(db);
  const result = adv.computeBuildingOccupancy({ sample: true });
  assert.equal(result.module, 'housing');
  assert.ok(result.recordsAnalyzed >= 0);
  db.close();
});
