import test from 'node:test';
import assert from 'node:assert/strict';
import { FRONTEND_MODULES } from '../../frontend/js/app.js';
import { createLmsContentApi } from '../../frontend/js/modules/lms-content.api.js';

test('lms-content frontend: module registered and API client wired', () => {
  assert.ok(FRONTEND_MODULES.some((m) => m.id === 'lms-content'));
  const calls = [];
  const client = createLmsContentApi({
    get: (p) => calls.push(['GET', p]),
    post: (p, b) => calls.push(['POST', p, b]),
  });
  client.list();
  client.create({ sample: 1 });
  assert.equal(calls[0][1], '/api/lms-content');
  assert.equal(calls[1][1], '/api/lms-content');
});
