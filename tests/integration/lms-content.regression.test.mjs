import test from 'node:test';
import assert from 'node:assert/strict';
import { createApp } from '../../server/app.mjs';

test('lms-content regression: module registered in /api/modules with valid metadata', async () => {
  const app = createApp({ dbPath: ':memory:', port: 0 });
  const addr = await app.listen(0, '127.0.0.1');
  try {
    const res = await fetch(`http://127.0.0.1:${addr.port}/api/modules`);
    assert.equal(res.status, 200);
    const body = await res.json();
    const found = body.modules.find((m) => m.id === 'lms-content');
    assert.ok(found);
    assert.equal(found.routePrefix, '/api/lms-content');
  } finally {
    await app.close();
  }
});
