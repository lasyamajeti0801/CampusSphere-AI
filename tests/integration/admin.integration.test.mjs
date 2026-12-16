import test from 'node:test';
import assert from 'node:assert/strict';
import { createApp } from '../../server/app.mjs';

test('admin integration: end-to-end API workflow passes', async () => {
  const app = createApp({ dbPath: ':memory:', port: 0 });
  const addr = await app.listen(0, '127.0.0.1');
  const baseUrl = `http://127.0.0.1:${addr.port}`;
  try {
  const res = await fetch(`${baseUrl}/api/admin/flags`, { method: 'PUT', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ key: 'ai_advisor_beta', enabled: true, description: 'Beta advisor' }) });
  assert.equal(res.status, 200);
  } finally {
    await app.close();
  }
});
