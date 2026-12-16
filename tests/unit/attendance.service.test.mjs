import test from 'node:test';
import assert from 'node:assert/strict';
import { join } from 'node:path';
import { createDatabase } from '../../server/db/connection.mjs';
import { runMigrations } from '../../server/db/migrator.mjs';
import { AttendanceService } from '../../server/modules/attendance/attendance.service.mjs';

test('attendance service: core domain workflow succeeds', () => {
  const db = createDatabase(':memory:');
  runMigrations(db, join(process.cwd(), 'server', 'migrations'));
  const service = new AttendanceService(db);
  const u = Number(db.prepare("INSERT INTO users (email, password_hash, full_name) VALUES ('a1@c.edu','x:y','A1')").run().lastInsertRowid);
  const d = Number(db.prepare("INSERT INTO departments (code, name, school) VALUES ('CS','CS','Eng')").run().lastInsertRowid);
  const c = Number(db.prepare("INSERT INTO courses (department_id, code, title) VALUES (?,'CS110','Systems')").run(d).lastInsertRowid);
  const t = Number(db.prepare("INSERT INTO academic_terms (code, name, start_date, end_date) VALUES ('F26','Fall','2026-08-24','2026-12-10')").run().lastInsertRowid);
  const sec = Number(db.prepare("INSERT INTO course_sections (term_id, course_id, section_code, room, days_pattern, start_minute, end_minute) VALUES (?, ?, '01', 'R2', 'TR', 600, 660)").run(t, c).lastInsertRowid);
  const sess = service.openSession({ sectionId: sec, sessionDate: '2026-09-01', topic: 'Memory' });
  service.checkIn({ sessionId: sess.id, studentUserId: u, checkinCode: sess.checkin_code });
  assert.equal(service.getAttendanceRate({ studentUserId: u, sectionId: sec }).attendanceRate, 100);
  db.close();
});
