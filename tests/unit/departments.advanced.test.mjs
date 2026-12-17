import test from 'node:test';
import assert from 'node:assert/strict';
import { join } from 'node:path';
import { createDatabase } from '../../server/db/connection.mjs';
import { runMigrations } from '../../server/db/migrator.mjs';
import { DepartmentsAdvancedService } from '../../server/modules/departments/departments.advanced.mjs';

test('departments advanced: summarizeDepartmentLoad analyzes module state', () => {
  const db = createDatabase(':memory:');
  runMigrations(db, join(process.cwd(), 'server', 'migrations'));
  const adv = new DepartmentsAdvancedService(db);
  const result = adv.summarizeDepartmentLoad({ sample: true });
  assert.equal(result.module, 'departments');
  assert.ok(result.recordsAnalyzed >= 0);
  db.close();
});
