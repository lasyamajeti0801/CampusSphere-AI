import test from 'node:test';
import assert from 'node:assert/strict';
import { join } from 'node:path';
import { createDatabase } from '../../server/db/connection.mjs';
import { runMigrations } from '../../server/db/migrator.mjs';
import { RbacService } from '../../server/modules/rbac/rbac.service.mjs';

test('rbac service: core domain workflow succeeds', () => {
  const db = createDatabase(':memory:');
  runMigrations(db, join(process.cwd(), 'server', 'migrations'));
  const service = new RbacService(db);
  const perm = service.definePermission({ code: 'courses:write', resource: 'courses', action: 'write', description: 'Manage catalog' });
  assert.equal(perm.code, 'courses:write');
  service.assignRolePermission({ role: 'faculty', permissionCode: 'courses:write' });
  assert.equal(service.evaluateAccess({ role: 'faculty', permissionCode: 'courses:write' }).allowed, true);
  assert.equal(service.evaluateAccess({ role: 'student', permissionCode: 'courses:write' }).allowed, false);
  db.close();
});
