import test from 'node:test';
import assert from 'node:assert/strict';
import { createApp } from '../../server/app.mjs';

test('attendance integration: end-to-end API workflow passes', async () => {
  const app = createApp({ dbPath: ':memory:', port: 0 });
  const addr = await app.listen(0, '127.0.0.1');
  const baseUrl = `http://127.0.0.1:${addr.port}`;
  try {
  const sessList = await fetch(`${baseUrl}/api/attendance/sessions`);
  assert.equal(sessList.status, 200);
  const rateRes = await fetch(`${baseUrl}/api/attendance/rate?studentUserId=1&sectionId=1`);
  assert.equal((await rateRes.json()).attendanceRate, 100);
  } finally {
    await app.close();
  }
});
