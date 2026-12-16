import test from 'node:test';
import assert from 'node:assert/strict';
import { join } from 'node:path';
import { createDatabase } from '../../server/db/connection.mjs';
import { runMigrations } from '../../server/db/migrator.mjs';
import { LmsContentService } from '../../server/modules/lms-content/lms-content.service.mjs';

test('lms-content service: core domain workflow succeeds', () => {
  const db = createDatabase(':memory:');
  runMigrations(db, join(process.cwd(), 'server', 'migrations'));
  const service = new LmsContentService(db);
  const u = Number(db.prepare("INSERT INTO users (email, password_hash, full_name) VALUES ('lms@c.edu','x:y','LMS')").run().lastInsertRowid);
  const d = Number(db.prepare("INSERT INTO departments (code, name, school) VALUES ('CS','CS','Eng')").run().lastInsertRowid);
  const c = Number(db.prepare("INSERT INTO courses (department_id, code, title) VALUES (?,'CS150','OS')").run(d).lastInsertRowid);
  const mat = service.createMaterial({ courseId: c, weekNumber: 1, title: 'Processes', contentType: 'lecture', resourceUrl: 'https://cdn.campus.edu/os1.pdf' });
  service.markCompleted({ materialId: mat.id, studentUserId: u });
  assert.equal(service.getCourseProgress({ courseId: c, studentUserId: u }).completionPercent, 100);
  db.close();
});
