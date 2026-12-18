import test from 'node:test';
import assert from 'node:assert/strict';
import { join } from 'node:path';
import { createDatabase } from '../../server/db/connection.mjs';
import { runMigrations } from '../../server/db/migrator.mjs';
import { ProfilesAdvancedService } from '../../server/modules/profiles/profiles.advanced.mjs';

test('profiles advanced: findSimilarMentors analyzes module state', () => {
  const db = createDatabase(':memory:');
  runMigrations(db, join(process.cwd(), 'server', 'migrations'));
  const adv = new ProfilesAdvancedService(db);
  const result = adv.findSimilarMentors({ sample: true });
  assert.equal(result.module, 'profiles');
  assert.ok(result.recordsAnalyzed >= 0);
  db.close();
});
