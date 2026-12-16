import test from 'node:test';
import assert from 'node:assert/strict';
import { createApp } from '../../server/app.mjs';
import { hashPassword, verifyPassword, signToken, verifyToken } from '../../server/http/authMiddleware.mjs';
import { AppState } from '../../frontend/js/core/state.js';
import { escapeHtml, renderStatCards } from '../../frontend/js/core/components.js';

test('foundation: app health and modules endpoints respond cleanly', async () => {
  const app = createApp({ dbPath: ':memory:', port: 0 });
  const addr = await app.listen(0, '127.0.0.1');
  try {
    const res = await fetch(`http://127.0.0.1:${addr.port}/api/health`);
    assert.equal(res.status, 200);
    const body = await res.json();
    assert.equal(body.status, 'ok');
    assert.equal(body.service, 'CampusSphere AI');

    const modsRes = await fetch(`http://127.0.0.1:${addr.port}/api/modules`);
    assert.equal(modsRes.status, 200);
    const modsBody = await modsRes.json();
    assert.ok(Array.isArray(modsBody.modules));
  } finally {
    await app.close();
  }
});

test('foundation: password hashing and JWT HMAC signing round-trip', () => {
  const hash = hashPassword('CampusSphere!2026');
  assert.equal(verifyPassword('CampusSphere!2026', hash), true);
  assert.equal(verifyPassword('WrongPassword', hash), false);

  const token = signToken({ sub: 42, role: 'student' }, 'test-secret', 300);
  const claims = verifyToken(token, 'test-secret');
  assert.equal(claims.sub, 42);
  assert.equal(claims.role, 'student');
  assert.equal(verifyToken(token, 'wrong-secret'), null);
});

test('foundation: frontend core state and HTML escaping', () => {
  const state = new AppState({ theme: 'dark' });
  let notified = 0;
  const unsub = state.subscribe(() => {
    notified += 1;
  });
  state.set({ theme: 'light' });
  assert.equal(state.get('theme'), 'light');
  assert.equal(notified, 1);
  unsub();

  assert.equal(escapeHtml('<script>alert(1)</script>'), '&lt;script&gt;alert(1)&lt;/script&gt;');
  const html = renderStatCards([{ label: 'Users', value: 12 }]);
  assert.match(html, /Users/);
  assert.match(html, /12/);
});
