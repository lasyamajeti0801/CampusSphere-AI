import test from 'node:test';
import assert from 'node:assert/strict';
import { FRONTEND_MODULES } from '../../frontend/js/app.js';
import { createHousingApi } from '../../frontend/js/modules/housing.api.js';

test('housing frontend: module registered and API client wired', () => {
  assert.ok(FRONTEND_MODULES.some((m) => m.id === 'housing'));
  const calls = [];
  const client = createHousingApi({
    get: (p) => calls.push(['GET', p]),
    post: (p, b) => calls.push(['POST', p, b]),
  });
  client.list();
  client.create({ sample: 1 });
  assert.equal(calls[0][1], '/api/housing/rooms');
  assert.equal(calls[1][1], '/api/housing/rooms');
});
