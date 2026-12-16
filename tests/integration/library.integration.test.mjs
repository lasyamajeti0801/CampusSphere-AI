import test from 'node:test';
import assert from 'node:assert/strict';
import { createApp } from '../../server/app.mjs';

test('library integration: end-to-end API workflow passes', async () => {
  const app = createApp({ dbPath: ':memory:', port: 0 });
  const addr = await app.listen(0, '127.0.0.1');
  const baseUrl = `http://127.0.0.1:${addr.port}`;
  try {
  const res = await fetch(`${baseUrl}/api/library`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ isbnOrCode: '978-0131103627', title: 'C Programming', author: 'Kernighan & Ritchie', copies: 2 }) });
  assert.equal(res.status, 201);
  } finally {
    await app.close();
  }
});
