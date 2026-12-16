import test from 'node:test';
import assert from 'node:assert/strict';
import { FRONTEND_MODULES } from '../../frontend/js/app.js';
import { createAiTutorApi } from '../../frontend/js/modules/ai-tutor.api.js';

test('ai-tutor frontend: module registered and API client wired', () => {
  assert.ok(FRONTEND_MODULES.some((m) => m.id === 'ai-tutor'));
  const calls = [];
  const client = createAiTutorApi({
    get: (p) => calls.push(['GET', p]),
    post: (p, b) => calls.push(['POST', p, b]),
  });
  client.list();
  client.create({ sample: 1 });
  assert.equal(calls[0][1], '/api/ai-tutor/sessions');
  assert.equal(calls[1][1], '/api/ai-tutor/ask');
});
