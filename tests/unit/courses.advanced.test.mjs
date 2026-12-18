import test from 'node:test';
import assert from 'node:assert/strict';
import { join } from 'node:path';
import { createDatabase } from '../../server/db/connection.mjs';
import { runMigrations } from '../../server/db/migrator.mjs';
import { CoursesAdvancedService } from '../../server/modules/courses/courses.advanced.mjs';

test('courses advanced: computeCourseDepths analyzes module state', () => {
  const db = createDatabase(':memory:');
  runMigrations(db, join(process.cwd(), 'server', 'migrations'));
  const adv = new CoursesAdvancedService(db);
  const result = adv.computeCourseDepths({ sample: true });
  assert.equal(result.module, 'courses');
  assert.ok(result.recordsAnalyzed >= 0);
  db.close();
});
