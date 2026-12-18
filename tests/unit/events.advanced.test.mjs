import test from 'node:test';
import assert from 'node:assert/strict';
import { join } from 'node:path';
import { createDatabase } from '../../server/db/connection.mjs';
import { runMigrations } from '../../server/db/migrator.mjs';
import { EventsAdvancedService } from '../../server/modules/events/events.advanced.mjs';

test('events advanced: computeEventFillRates analyzes module state', () => {
  const db = createDatabase(':memory:');
  runMigrations(db, join(process.cwd(), 'server', 'migrations'));
  const adv = new EventsAdvancedService(db);
  const result = adv.computeEventFillRates({ sample: true });
  assert.equal(result.module, 'events');
  assert.ok(result.recordsAnalyzed >= 0);
  db.close();
});
