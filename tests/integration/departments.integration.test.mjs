import test from 'node:test';
import assert from 'node:assert/strict';
import { createApp } from '../../server/app.mjs';

test('departments integration: end-to-end API workflow passes', async () => {
  const app = createApp({ dbPath: ':memory:', port: 0 });
  const addr = await app.listen(0, '127.0.0.1');
  const baseUrl = `http://127.0.0.1:${addr.port}`;
  try {
  const deptRes = await fetch(`${baseUrl}/api/departments`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ code: 'MATH', name: 'Mathematics', school: 'Sciences' }) });
  assert.equal(deptRes.status, 201);
  const { department } = await deptRes.json();
  const progRes = await fetch(`${baseUrl}/api/departments/programs`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ departmentId: department.id, code: 'MS-MATH', title: 'M.S. Applied Math', degreeLevel: 'MS', requiredCredits: 36 }) });
  assert.equal(progRes.status, 201);
  } finally {
    await app.close();
  }
});
