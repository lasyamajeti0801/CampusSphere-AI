import test from 'node:test';
import assert from 'node:assert/strict';
import { join } from 'node:path';
import { createDatabase } from '../../server/db/connection.mjs';
import { runMigrations } from '../../server/db/migrator.mjs';
import { CoursesService } from '../../server/modules/courses/courses.service.mjs';

test('courses service: core domain workflow succeeds', () => {
  const db = createDatabase(':memory:');
  runMigrations(db, join(process.cwd(), 'server', 'migrations'));
  const service = new CoursesService(db);
  const dept = db.prepare("INSERT INTO departments (code, name, school) VALUES ('CS', 'CS', 'Eng')").run();
  const c1 = service.createCourse({ departmentId: Number(dept.lastInsertRowid), code: 'CS101', title: 'Intro CS', credits: 4 });
  const c2 = service.createCourse({ departmentId: Number(dept.lastInsertRowid), code: 'CS201', title: 'Data Structures', credits: 4 });
  service.addPrerequisite({ courseId: c2.id, prereqCourseId: c1.id });
  assert.throws(() => service.addPrerequisite({ courseId: c1.id, prereqCourseId: c2.id }));
  db.close();
});
