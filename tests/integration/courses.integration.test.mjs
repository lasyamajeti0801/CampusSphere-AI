import test from 'node:test';
import assert from 'node:assert/strict';
import { createApp } from '../../server/app.mjs';

test('courses integration: end-to-end API workflow passes', async () => {
  const app = createApp({ dbPath: ':memory:', port: 0 });
  const addr = await app.listen(0, '127.0.0.1');
  const baseUrl = `http://127.0.0.1:${addr.port}`;
  try {
  const d = await (await fetch(`${baseUrl}/api/departments`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ code: 'EE', name: 'Electrical Eng', school: 'Eng' }) })).json();
  const c1 = await (await fetch(`${baseUrl}/api/courses`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ departmentId: d.department.id, code: 'EE101', title: 'Circuits I', credits: 3 }) })).json();
  const c2 = await (await fetch(`${baseUrl}/api/courses`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ departmentId: d.department.id, code: 'EE201', title: 'Circuits II', credits: 3 }) })).json();
  const preRes = await fetch(`${baseUrl}/api/courses/${c2.course.id}/prerequisites`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ prereqCourseId: c1.course.id }) });
  assert.equal(preRes.status, 201);
  } finally {
    await app.close();
  }
});
