import test from 'node:test';
import assert from 'node:assert/strict';
import { FRONTEND_MODULES } from '../../frontend/js/app.js';
import { createNotificationsApi } from '../../frontend/js/modules/notifications.api.js';

test('notifications frontend: module registered and API client wired', () => {
  assert.ok(FRONTEND_MODULES.some((m) => m.id === 'notifications'));
  const calls = [];
  const client = createNotificationsApi({
    get: (p) => calls.push(['GET', p]),
    post: (p, b) => calls.push(['POST', p, b]),
  });
  client.list();
  client.create({ sample: 1 });
  assert.equal(calls[0][1], '/api/notifications');
  assert.equal(calls[1][1], '/api/notifications');
});
