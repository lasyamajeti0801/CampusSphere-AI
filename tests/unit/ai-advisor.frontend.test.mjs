import test from 'node:test';
import assert from 'node:assert/strict';
import { FRONTEND_MODULES } from '../../frontend/js/app.js';
import { createAiAdvisorApi } from '../../frontend/js/modules/ai-advisor.api.js';

test('ai-advisor frontend: module registered and API client wired', () => {
  assert.ok(FRONTEND_MODULES.some((m) => m.id === 'ai-advisor'));
  const calls = [];
  const client = createAiAdvisorApi({
    get: (p) => calls.push(['GET', p]),
    post: (p, b) => calls.push(['POST', p, b]),
  });
  client.list();
  client.create({ sample: 1 });
  assert.equal(calls[0][1], '/api/ai-advisor/plans');
  assert.equal(calls[1][1], '/api/ai-advisor/recommend');
});
