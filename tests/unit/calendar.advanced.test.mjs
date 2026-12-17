import test from 'node:test';
import assert from 'node:assert/strict';
import { join } from 'node:path';
import { createDatabase } from '../../server/db/connection.mjs';
import { runMigrations } from '../../server/db/migrator.mjs';
import { CalendarAdvancedService } from '../../server/modules/calendar/calendar.advanced.mjs';

test('calendar advanced: findOverlappingEvents analyzes module state', () => {
  const db = createDatabase(':memory:');
  runMigrations(db, join(process.cwd(), 'server', 'migrations'));
  const adv = new CalendarAdvancedService(db);
  const result = adv.findOverlappingEvents({ sample: true });
  assert.equal(result.module, 'calendar');
  assert.ok(result.recordsAnalyzed >= 0);
  db.close();
});
