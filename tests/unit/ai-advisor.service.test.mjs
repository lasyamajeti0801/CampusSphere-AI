import test from 'node:test';
import assert from 'node:assert/strict';
import { join } from 'node:path';
import { createDatabase } from '../../server/db/connection.mjs';
import { runMigrations } from '../../server/db/migrator.mjs';
import { AiAdvisorService } from '../../server/modules/ai-advisor/ai-advisor.service.mjs';

test('ai-advisor service: core domain workflow succeeds', () => {
  const db = createDatabase(':memory:');
  runMigrations(db, join(process.cwd(), 'server', 'migrations'));
  const service = new AiAdvisorService(db);
  const u = Number(db.prepare("INSERT INTO users (email, password_hash, full_name) VALUES ('adv@c.edu','x:y','Adv')").run().lastInsertRowid);
  const d = Number(db.prepare("INSERT INTO departments (code, name, school) VALUES ('CS','CS','Eng')").run().lastInsertRowid);
  db.prepare("INSERT INTO courses (department_id, code, title, description, credits) VALUES (?,'CS410','Machine Learning','Neural networks and AI',4)").run(d);
  const plan = service.generatePlan({ studentUserId: u, careerGoal: 'AI Machine Learning', maxCredits: 12 });
  assert.equal(plan.recommendedCourses[0].code, 'CS410');
  db.close();
});
