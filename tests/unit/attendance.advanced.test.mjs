import test from 'node:test';
import assert from 'node:assert/strict';
import { join } from 'node:path';
import { createDatabase } from '../../server/db/connection.mjs';
import { runMigrations } from '../../server/db/migrator.mjs';
import { AttendanceAdvancedService } from '../../server/modules/attendance/attendance.advanced.mjs';

test('attendance advanced: detectAbsenceStreaks analyzes module state', () => {
  const db = createDatabase(':memory:');
  runMigrations(db, join(process.cwd(), 'server', 'migrations'));
  const adv = new AttendanceAdvancedService(db);
  const result = adv.detectAbsenceStreaks({ sample: true });
  assert.equal(result.module, 'attendance');
  assert.ok(result.recordsAnalyzed >= 0);
  db.close();
});
