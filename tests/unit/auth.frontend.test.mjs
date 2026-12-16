import test from 'node:test';
import assert from 'node:assert/strict';
import { FRONTEND_MODULES } from '../../frontend/js/app.js';
import { createAuthApi } from '../../frontend/js/modules/auth.api.js';

test('auth frontend: registers module and exposes auth API client bindings', () => {
  assert.ok(FRONTEND_MODULES.some((m) => m.id === 'auth'));
  const calls = [];
  const fakeApi = {
    post: (p, b) => calls.push(['POST', p, b]),
    get: (p, q) => calls.push(['GET', p, q]),
  };
  const client = createAuthApi(fakeApi);
  client.login({ email: 'a@b.edu', password: 'pw' });
  client.me();
  assert.equal(calls[0][1], '/api/auth/login');
  assert.equal(calls[1][1], '/api/auth/me');
});
