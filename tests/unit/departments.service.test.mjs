import test from 'node:test';
import assert from 'node:assert/strict';
import { join } from 'node:path';
import { createDatabase } from '../../server/db/connection.mjs';
import { runMigrations } from '../../server/db/migrator.mjs';
import { DepartmentsService } from '../../server/modules/departments/departments.service.mjs';

test('departments service: core domain workflow succeeds', () => {
  const db = createDatabase(':memory:');
  runMigrations(db, join(process.cwd(), 'server', 'migrations'));
  const service = new DepartmentsService(db);
  const dept = service.createDepartment({ code: 'CS', name: 'Computer Science', school: 'Engineering', building: 'Turing Hall' });
  const prog = service.createProgram({ departmentId: dept.id, code: 'BS-CS', title: 'B.S. Computer Science', degreeLevel: 'BS', requiredCredits: 124 });
  assert.equal(prog.required_credits, 124);
  assert.equal(service.listDepartments()[0].program_count, 1);
  db.close();
});
