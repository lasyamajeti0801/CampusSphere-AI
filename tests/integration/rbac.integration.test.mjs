import test from 'node:test';
import assert from 'node:assert/strict';
import { createApp } from '../../server/app.mjs';

test('rbac integration: end-to-end API workflow passes', async () => {
  const app = createApp({ dbPath: ':memory:', port: 0 });
  const addr = await app.listen(0, '127.0.0.1');
  const baseUrl = `http://127.0.0.1:${addr.port}`;
  try {
  const permRes = await fetch(`${baseUrl}/api/rbac/permissions`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ code: 'grades:publish', resource: 'gradebook', action: 'publish', description: 'Publish final grades' }),
  });
  assert.equal(permRes.status, 201);
  const bindRes = await fetch(`${baseUrl}/api/rbac/roles`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ role: 'faculty', permissionCode: 'grades:publish' }),
  });
  assert.equal(bindRes.status, 201);
  const evalRes = await fetch(`${baseUrl}/api/rbac/evaluate`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ role: 'faculty', permissionCode: 'grades:publish' }),
  });
  assert.equal((await evalRes.json()).allowed, true);
  } finally {
    await app.close();
  }
});
