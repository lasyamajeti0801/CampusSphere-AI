import test from 'node:test';
import assert from 'node:assert/strict';
import { join } from 'node:path';
import { createDatabase } from '../../server/db/connection.mjs';
import { runMigrations } from '../../server/db/migrator.mjs';
import { EnrollmentService } from '../../server/modules/enrollment/enrollment.service.mjs';

test('enrollment service: core domain workflow succeeds', () => {
  const db = createDatabase(':memory:');
  runMigrations(db, join(process.cwd(), 'server', 'migrations'));
  const service = new EnrollmentService(db);
  const u1 = Number(db.prepare("INSERT INTO users (email, password_hash, full_name) VALUES ('s1@c.edu','x:y','S1')").run().lastInsertRowid);
  const u2 = Number(db.prepare("INSERT INTO users (email, password_hash, full_name) VALUES ('s2@c.edu','x:y','S2')").run().lastInsertRowid);
  const d = Number(db.prepare("INSERT INTO departments (code, name, school) VALUES ('CS','CS','Eng')").run().lastInsertRowid);
  const c = Number(db.prepare("INSERT INTO courses (department_id, code, title) VALUES (?,'CS105','Web')").run(d).lastInsertRowid);
  const t = Number(db.prepare("INSERT INTO academic_terms (code, name, start_date, end_date) VALUES ('F26','Fall','2026-08-24','2026-12-10')").run().lastInsertRowid);
  const sec = Number(db.prepare("INSERT INTO course_sections (term_id, course_id, section_code, room, days_pattern, start_minute, end_minute, capacity) VALUES (?, ?, '01', 'R1', 'MW', 600, 660, 1)").run(t, c).lastInsertRowid);
  assert.equal(service.enroll({ studentUserId: u1, sectionId: sec }).status, 'enrolled');
  assert.equal(service.enroll({ studentUserId: u2, sectionId: sec }).status, 'waitlisted');
  const dropRes = service.drop({ studentUserId: u1, sectionId: sec });
  assert.equal(dropRes.promoted.student_user_id, u2);
  assert.equal(dropRes.promoted.status, 'enrolled');
  db.close();
});
