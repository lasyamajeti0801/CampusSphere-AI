import test from 'node:test';
import assert from 'node:assert/strict';
import { FRONTEND_MODULES } from '../../frontend/js/app.js';
import { createCalendarApi } from '../../frontend/js/modules/calendar.api.js';

test('calendar frontend: module registered and API client wired', () => {
  assert.ok(FRONTEND_MODULES.some((m) => m.id === 'calendar'));
  const calls = [];
  const client = createCalendarApi({
    get: (p) => calls.push(['GET', p]),
    post: (p, b) => calls.push(['POST', p, b]),
  });
  client.list();
  client.create({ sample: 1 });
  assert.equal(calls[0][1], '/api/calendar');
  assert.equal(calls[1][1], '/api/calendar');
});
