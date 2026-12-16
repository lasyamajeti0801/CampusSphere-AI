import test from 'node:test';
import assert from 'node:assert/strict';
import { FRONTEND_MODULES } from '../../frontend/js/app.js';
import { createRbacApi } from '../../frontend/js/modules/rbac.api.js';

test('rbac frontend: module registered and API client wired', () => {
  assert.ok(FRONTEND_MODULES.some((m) => m.id === 'rbac'));
  const calls = [];
  const client = createRbacApi({
    get: (p) => calls.push(['GET', p]),
    post: (p, b) => calls.push(['POST', p, b]),
  });
  client.list();
  client.create({ sample: 1 });
  assert.equal(calls[0][1], '/api/rbac/permissions');
  assert.equal(calls[1][1], '/api/rbac/permissions');
});
