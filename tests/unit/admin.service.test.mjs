import test from 'node:test';
import assert from 'node:assert/strict';
import { join } from 'node:path';
import { createDatabase } from '../../server/db/connection.mjs';
import { runMigrations } from '../../server/db/migrator.mjs';
import { AdminService } from '../../server/modules/admin/admin.service.mjs';

test('admin service: core domain workflow succeeds', () => {
  const db = createDatabase(':memory:');
  runMigrations(db, join(process.cwd(), 'server', 'migrations'));
  const service = new AdminService(db);
  const a = service.recordAudit({ action: 'ROLE_GRANT', resource: 'rbac', metadata: { role: 'advisor' } });
  assert.equal(a.action, 'ROLE_GRANT');
  const f = service.setFeatureFlag({ key: 'ai_tutor_v2', enabled: true, description: 'Enable study quizzes' });
  assert.equal(f.enabled, 1);
  db.close();
});
