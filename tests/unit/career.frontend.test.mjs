import test from 'node:test';
import assert from 'node:assert/strict';
import { FRONTEND_MODULES } from '../../frontend/js/app.js';
import { createCareerApi } from '../../frontend/js/modules/career.api.js';

test('career frontend: module registered and API client wired', () => {
  assert.ok(FRONTEND_MODULES.some((m) => m.id === 'career'));
  const calls = [];
  const client = createCareerApi({
    get: (p) => calls.push(['GET', p]),
    post: (p, b) => calls.push(['POST', p, b]),
  });
  client.list();
  client.create({ sample: 1 });
  assert.equal(calls[0][1], '/api/career/opportunities');
  assert.equal(calls[1][1], '/api/career/opportunities');
});
