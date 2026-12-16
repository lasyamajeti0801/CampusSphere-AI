import test from 'node:test';
import assert from 'node:assert/strict';
import { createApp } from '../../server/app.mjs';

test('ai-advisor integration: end-to-end API workflow passes', async () => {
  const app = createApp({ dbPath: ':memory:', port: 0 });
  const addr = await app.listen(0, '127.0.0.1');
  const baseUrl = `http://127.0.0.1:${addr.port}`;
  try {
  const u = (await (await fetch(`${baseUrl}/api/auth/register`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ email: 'adv.int@c.edu', password: 'Password123!', fullName: 'Adv' }) })).json()).user;
  const res = await fetch(`${baseUrl}/api/ai-advisor/recommend`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ studentUserId: u.id, careerGoal: 'Data Science', maxCredits: 15 }) });
  assert.equal(res.status, 201);
  } finally {
    await app.close();
  }
});
