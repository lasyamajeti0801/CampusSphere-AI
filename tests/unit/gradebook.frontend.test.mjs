import test from 'node:test';
import assert from 'node:assert/strict';
import { FRONTEND_MODULES } from '../../frontend/js/app.js';
import { createGradebookApi } from '../../frontend/js/modules/gradebook.api.js';

test('gradebook frontend: module registered and API client wired', () => {
  assert.ok(FRONTEND_MODULES.some((m) => m.id === 'gradebook'));
  const calls = [];
  const client = createGradebookApi({
    get: (p) => calls.push(['GET', p]),
    post: (p, b) => calls.push(['POST', p, b]),
  });
  client.list();
  client.create({ sample: 1 });
  assert.equal(calls[0][1], '/api/gradebook');
  assert.equal(calls[1][1], '/api/gradebook/publish');
});
