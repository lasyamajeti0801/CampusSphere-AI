import test from 'node:test';
import assert from 'node:assert/strict';
import { createApp } from '../../server/app.mjs';

test('discussions integration: end-to-end API workflow passes', async () => {
  const app = createApp({ dbPath: ':memory:', port: 0 });
  const addr = await app.listen(0, '127.0.0.1');
  const baseUrl = `http://127.0.0.1:${addr.port}`;
  try {
  const u = (await (await fetch(`${baseUrl}/api/auth/register`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ email: 'disc.int@c.edu', password: 'Password123!', fullName: 'Disc' }) })).json()).user;
  const thRes = await fetch(`${baseUrl}/api/discussions`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ authorUserId: u.id, title: 'Office Hours', body: 'Where is room 202?' }) });
  assert.equal(thRes.status, 201);
  } finally {
    await app.close();
  }
});
