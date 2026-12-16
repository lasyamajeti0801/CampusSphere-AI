import test from 'node:test';
import assert from 'node:assert/strict';
import { createApp } from '../../server/app.mjs';

test('sections integration: end-to-end API workflow passes', async () => {
  const app = createApp({ dbPath: ':memory:', port: 0 });
  const addr = await app.listen(0, '127.0.0.1');
  const baseUrl = `http://127.0.0.1:${addr.port}`;
  try {
  const d = await (await fetch(`${baseUrl}/api/departments`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ code: 'BIO', name: 'Biology', school: 'Sciences' }) })).json();
  const c = await (await fetch(`${baseUrl}/api/courses`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ departmentId: d.department.id, code: 'BIO101', title: 'Cell Biology' }) })).json();
  const t = await (await fetch(`${baseUrl}/api/sections/terms`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ code: 'SP27', name: 'Spring 2027', startDate: '2027-01-15', endDate: '2027-05-10' }) })).json();
  const sRes = await fetch(`${baseUrl}/api/sections`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ termId: t.term.id, courseId: c.course.id, sectionCode: 'A', room: 'LAB-202', daysPattern: 'TR', startMinute: 540, endMinute: 615, capacity: 25 }) });
  assert.equal(sRes.status, 201);
  } finally {
    await app.close();
  }
});
