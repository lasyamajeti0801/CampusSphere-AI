import test from 'node:test';
import assert from 'node:assert/strict';
import { FRONTEND_MODULES } from '../../frontend/js/app.js';
import { createAttendanceApi } from '../../frontend/js/modules/attendance.api.js';

test('attendance frontend: module registered and API client wired', () => {
  assert.ok(FRONTEND_MODULES.some((m) => m.id === 'attendance'));
  const calls = [];
  const client = createAttendanceApi({
    get: (p) => calls.push(['GET', p]),
    post: (p, b) => calls.push(['POST', p, b]),
  });
  client.list();
  client.create({ sample: 1 });
  assert.equal(calls[0][1], '/api/attendance/sessions');
  assert.equal(calls[1][1], '/api/attendance/sessions');
});
