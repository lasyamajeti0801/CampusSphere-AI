import test from 'node:test';
import assert from 'node:assert/strict';
import { join } from 'node:path';
import { createDatabase } from '../../server/db/connection.mjs';
import { runMigrations } from '../../server/db/migrator.mjs';
import { MessagingAdvancedService } from '../../server/modules/messaging/messaging.advanced.mjs';

test('messaging advanced: summarizeUnreadInbox analyzes module state', () => {
  const db = createDatabase(':memory:');
  runMigrations(db, join(process.cwd(), 'server', 'migrations'));
  const adv = new MessagingAdvancedService(db);
  const result = adv.summarizeUnreadInbox({ sample: true });
  assert.equal(result.module, 'messaging');
  assert.ok(result.recordsAnalyzed >= 0);
  db.close();
});
