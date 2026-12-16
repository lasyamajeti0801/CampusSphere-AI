import test from 'node:test';
import assert from 'node:assert/strict';
import { join } from 'node:path';
import { createDatabase } from '../../server/db/connection.mjs';
import { runMigrations } from '../../server/db/migrator.mjs';
import { CareerService } from '../../server/modules/career/career.service.mjs';

test('career service: core domain workflow succeeds', () => {
  const db = createDatabase(':memory:');
  runMigrations(db, join(process.cwd(), 'server', 'migrations'));
  const service = new CareerService(db);
  const u = Number(db.prepare("INSERT INTO users (email, password_hash, full_name) VALUES ('car@c.edu','x:y','Car')").run().lastInsertRowid);
  const opp = service.createOpportunity({ company: 'DeepMind', roleTitle: 'Research Intern', requiredSkills: ['Python', 'PyTorch'] });
  const app = service.applyWithMatch({ opportunityId: opp.id, studentUserId: u, studentSkills: ['Python'] });
  assert.equal(app.match_score, 50);
  db.close();
});
