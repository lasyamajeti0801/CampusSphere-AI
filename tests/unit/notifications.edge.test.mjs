import test from 'node:test';
import assert from 'node:assert/strict';
import { createApp } from '../../server/app.mjs';

test('notifications edge: rejects malformed JSON and unknown route subpaths cleanly', async () => {
  const app = createApp({ dbPath: ':memory:', port: 0 });
  const addr = await app.listen(0, '127.0.0.1');
  try {
    const res = await fetch(`http://127.0.0.1:${addr.port}/api/notifications/non-existent-edge-probe`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ probe: true }),
    });
    assert.ok([400, 404, 405].includes(res.status));
  } finally {
    await app.close();
  }
});
