import test from 'node:test';
import assert from 'node:assert/strict';
import { join } from 'node:path';
import { createDatabase } from '../../server/db/connection.mjs';
import { runMigrations } from '../../server/db/migrator.mjs';
import { NotificationsAdvancedService } from '../../server/modules/notifications/notifications.advanced.mjs';

test('notifications advanced: compileDigestBatch analyzes module state', () => {
  const db = createDatabase(':memory:');
  runMigrations(db, join(process.cwd(), 'server', 'migrations'));
  const adv = new NotificationsAdvancedService(db);
  const result = adv.compileDigestBatch({ sample: true });
  assert.equal(result.module, 'notifications');
  assert.ok(result.recordsAnalyzed >= 0);
  db.close();
});
