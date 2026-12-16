import test from 'node:test';
import assert from 'node:assert/strict';
import { createApp } from '../../server/app.mjs';

test('profiles integration: end-to-end API workflow passes', async () => {
  const app = createApp({ dbPath: ':memory:', port: 0 });
  const addr = await app.listen(0, '127.0.0.1');
  const baseUrl = `http://127.0.0.1:${addr.port}`;
  try {
  const reg = await fetch(`${baseUrl}/api/auth/register`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ email: 'prof.int@campus.edu', password: 'Password123!', fullName: 'Prof Integration', role: 'faculty' }) });
  const { user } = await reg.json();
  const createRes = await fetch(`${baseUrl}/api/profiles`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ userId: user.id, displayName: 'Dr. Integration', classification: 'faculty', majorOrTitle: 'AI Systems', skills: ['Distributed Systems', 'LLMs'] }) });
  assert.equal(createRes.status, 201);
  const listRes = await fetch(`${baseUrl}/api/profiles?q=Systems`);
  assert.equal((await listRes.json()).profiles.length, 1);
  } finally {
    await app.close();
  }
});
