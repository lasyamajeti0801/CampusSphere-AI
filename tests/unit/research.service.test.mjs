import test from 'node:test';
import assert from 'node:assert/strict';
import { join } from 'node:path';
import { createDatabase } from '../../server/db/connection.mjs';
import { runMigrations } from '../../server/db/migrator.mjs';
import { ResearchService } from '../../server/modules/research/research.service.mjs';

test('research service: core domain workflow succeeds', () => {
  const db = createDatabase(':memory:');
  runMigrations(db, join(process.cwd(), 'server', 'migrations'));
  const service = new ResearchService(db);
  const lab = service.createLab({ name: 'Autonomous Robotics Lab', focusArea: 'Perception & Planning', grantBudgetCents: 50000000 });
  const m = service.addMilestone({ labId: lab.id, title: 'ICRA Paper Draft', dueDate: '2026-09-15' });
  assert.equal(m.status, 'planned');
  db.close();
});
