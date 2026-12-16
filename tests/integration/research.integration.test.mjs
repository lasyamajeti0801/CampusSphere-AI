import test from 'node:test';
import assert from 'node:assert/strict';
import { createApp } from '../../server/app.mjs';

test('research integration: end-to-end API workflow passes', async () => {
  const app = createApp({ dbPath: ':memory:', port: 0 });
  const addr = await app.listen(0, '127.0.0.1');
  const baseUrl = `http://127.0.0.1:${addr.port}`;
  try {
  const res = await fetch(`${baseUrl}/api/research/labs`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ name: 'NLP Alignment Lab', focusArea: 'Safe LLMs', grantBudgetCents: 25000000 }) });
  assert.equal(res.status, 201);
  } finally {
    await app.close();
  }
});
