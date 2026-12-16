import test from 'node:test';
import assert from 'node:assert/strict';
import { createApp } from '../../server/app.mjs';

test('calendar integration: end-to-end API workflow passes', async () => {
  const app = createApp({ dbPath: ':memory:', port: 0 });
  const addr = await app.listen(0, '127.0.0.1');
  const baseUrl = `http://127.0.0.1:${addr.port}`;
  try {
  const cr = await fetch(`${baseUrl}/api/calendar`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ title: 'Convocation', eventType: 'holiday', startsAt: '2026-09-01T10:00:00Z', endsAt: '2026-09-01T12:00:00Z' }) });
  assert.equal(cr.status, 201);
  const ic = await fetch(`${baseUrl}/api/calendar/ical`);
  assert.match((await ic.json()).ical, /Convocation/);
  } finally {
    await app.close();
  }
});
