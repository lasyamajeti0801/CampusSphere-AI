import test from 'node:test';
import assert from 'node:assert/strict';
import { join } from 'node:path';
import { createDatabase } from '../../server/db/connection.mjs';
import { runMigrations } from '../../server/db/migrator.mjs';
import { AssignmentsService } from '../../server/modules/assignments/assignments.service.mjs';

test('assignments service: core domain workflow succeeds', () => {
  const db = createDatabase(':memory:');
  runMigrations(db, join(process.cwd(), 'server', 'migrations'));
  const service = new AssignmentsService(db);
  const u = Number(db.prepare("INSERT INTO users (email, password_hash, full_name) VALUES ('hw@c.edu','x:y','HW')").run().lastInsertRowid);
  const d = Number(db.prepare("INSERT INTO departments (code, name, school) VALUES ('CS','CS','Eng')").run().lastInsertRowid);
  const c = Number(db.prepare("INSERT INTO courses (department_id, code, title) VALUES (?,'CS120','Labs')").run(d).lastInsertRowid);
  const t = Number(db.prepare("INSERT INTO academic_terms (code, name, start_date, end_date) VALUES ('F26','Fall','2026-08-24','2026-12-10')").run().lastInsertRowid);
  const sec = Number(db.prepare("INSERT INTO course_sections (term_id, course_id, section_code, room, days_pattern, start_minute, end_minute) VALUES (?, ?, '01', 'R3', 'MW', 600, 660)").run(t, c).lastInsertRowid);
  const asg = service.createAssignment({ sectionId: sec, title: 'Lab 1', dueAt: '2026-09-10T23:59:00Z', latePenaltyPerDay: 5 });
  const sub = service.submitWork({ assignmentId: asg.id, studentUserId: u, contentUrl: 'https://git.campus.edu/lab1', submittedAt: '2026-09-12T10:00:00Z' });
  const graded = service.gradeSubmission({ submissionId: sub.id, rawScore: 95, rubricFeedback: 'Solid work' });
  assert.equal(graded.penalty_applied, 10);
  assert.equal(graded.final_score, 85);
  db.close();
});
