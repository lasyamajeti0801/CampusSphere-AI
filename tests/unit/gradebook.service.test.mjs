import test from 'node:test';
import assert from 'node:assert/strict';
import { join } from 'node:path';
import { createDatabase } from '../../server/db/connection.mjs';
import { runMigrations } from '../../server/db/migrator.mjs';
import { GradebookService } from '../../server/modules/gradebook/gradebook.service.mjs';

test('gradebook service: core domain workflow succeeds', () => {
  const db = createDatabase(':memory:');
  runMigrations(db, join(process.cwd(), 'server', 'migrations'));
  const service = new GradebookService(db);
  const u = Number(db.prepare("INSERT INTO users (email, password_hash, full_name) VALUES ('g1@c.edu','x:y','G1')").run().lastInsertRowid);
  const d = Number(db.prepare("INSERT INTO departments (code, name, school) VALUES ('CS','CS','Eng')").run().lastInsertRowid);
  const c1 = Number(db.prepare("INSERT INTO courses (department_id, code, title, credits) VALUES (?,'CS101','Intro',4)").run(d).lastInsertRowid);
  const t = Number(db.prepare("INSERT INTO academic_terms (code, name, start_date, end_date) VALUES ('F26','Fall','2026-08-24','2026-12-10')").run().lastInsertRowid);
  const s1 = Number(db.prepare("INSERT INTO course_sections (term_id, course_id, section_code, room, days_pattern, start_minute, end_minute) VALUES (?, ?, '01', 'R4', 'MW', 600, 660)").run(t, c1).lastInsertRowid);
  const g = service.publishGrade({ studentUserId: u, sectionId: s1, numericScore: 95 });
  assert.equal(g.letter_grade, 'A');
  assert.equal(service.getTranscript(u).gpa, 4.0);
  db.close();
});
