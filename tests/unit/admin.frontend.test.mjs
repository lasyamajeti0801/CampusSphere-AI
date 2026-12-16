import test from 'node:test';
import assert from 'node:assert/strict';
import { FRONTEND_MODULES } from '../../frontend/js/app.js';
import { createAdminApi } from '../../frontend/js/modules/admin.api.js';

test('admin frontend: module registered and API client wired', () => {
  assert.ok(FRONTEND_MODULES.some((m) => m.id === 'admin'));
  const calls = [];
  const client = createAdminApi({
    get: (p) => calls.push(['GET', p]),
    post: (p, b) => calls.push(['POST', p, b]),
  });
  client.list();
  client.create({ sample: 1 });
  assert.equal(calls[0][1], '/api/admin/audits');
  assert.equal(calls[1][1], '/api/admin/audits');
});
