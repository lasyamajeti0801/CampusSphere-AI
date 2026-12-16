import test from 'node:test';
import assert from 'node:assert/strict';
import { FRONTEND_MODULES } from '../../frontend/js/app.js';
import { createAnalyticsApi } from '../../frontend/js/modules/analytics.api.js';

test('analytics frontend: module registered and API client wired', () => {
  assert.ok(FRONTEND_MODULES.some((m) => m.id === 'analytics'));
  const calls = [];
  const client = createAnalyticsApi({
    get: (p) => calls.push(['GET', p]),
    post: (p, b) => calls.push(['POST', p, b]),
  });
  client.list();
  client.create({ sample: 1 });
  assert.equal(calls[0][1], '/api/analytics/overview');
  assert.equal(calls[1][1], '/api/analytics/retention');
});
