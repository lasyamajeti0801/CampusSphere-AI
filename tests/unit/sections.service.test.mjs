import test from 'node:test';
import assert from 'node:assert/strict';
import { join } from 'node:path';
import { createDatabase } from '../../server/db/connection.mjs';
import { runMigrations } from '../../server/db/migrator.mjs';
import { SectionsService } from '../../server/modules/sections/sections.service.mjs';

test('sections service: core domain workflow succeeds', () => {
  const db = createDatabase(':memory:');
  runMigrations(db, join(process.cwd(), 'server', 'migrations'));
  const service = new SectionsService(db);
  const dept = db.prepare("INSERT INTO departments (code, name, school) VALUES ('CS', 'CS', 'Eng')").run();
  const c = db.prepare("INSERT INTO courses (department_id, code, title) VALUES (?, 'CS301', 'Algorithms')").run(Number(dept.lastInsertRowid));
  const term = service.createTerm({ code: 'FA26', name: 'Fall 2026', startDate: '2026-08-24', endDate: '2026-12-12', isCurrent: 1 });
  const sec = service.createSection({ termId: term.id, courseId: Number(c.lastInsertRowid), sectionCode: '01', room: 'SCI-101', daysPattern: 'MWF', startMinute: 600, endMinute: 650, capacity: 40 });
  assert.equal(sec.room, 'SCI-101');
  assert.throws(() => service.createSection({ termId: term.id, courseId: Number(c.lastInsertRowid), sectionCode: '02', room: 'SCI-101', daysPattern: 'MW', startMinute: 620, endMinute: 670 }));
  db.close();
});
