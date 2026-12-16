import test from 'node:test';
import assert from 'node:assert/strict';
import { createApp } from '../../server/app.mjs';

test('enrollment integration: end-to-end API workflow passes', async () => {
  const app = createApp({ dbPath: ':memory:', port: 0 });
  const addr = await app.listen(0, '127.0.0.1');
  const baseUrl = `http://127.0.0.1:${addr.port}`;
  try {
  const u1 = (await (await fetch(`${baseUrl}/api/auth/register`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ email: 'e1@c.edu', password: 'Password123!', fullName: 'E1' }) })).json()).user;
  const d = (await (await fetch(`${baseUrl}/api/departments`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ code: 'PHY', name: 'Physics', school: 'Sci' }) })).json()).department;
  const c = (await (await fetch(`${baseUrl}/api/courses`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ departmentId: d.id, code: 'PHY101', title: 'Mechanics' }) })).json()).course;
  const t = (await (await fetch(`${baseUrl}/api/sections/terms`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ code: 'W27', name: 'Winter', startDate: '2027-01-05', endDate: '2027-03-20' }) })).json()).term;
  const s = (await (await fetch(`${baseUrl}/api/sections`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ termId: t.id, courseId: c.id, sectionCode: '01', room: 'P100', daysPattern: 'MWF', startMinute: 500, endMinute: 550, capacity: 2 }) })).json()).section;
  const eRes = await fetch(`${baseUrl}/api/enrollment/register`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ studentUserId: u1.id, sectionId: s.id }) });
  assert.equal(eRes.status, 201);
  } finally {
    await app.close();
  }
});
