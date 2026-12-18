import test from 'node:test';
import assert from 'node:assert/strict';
import { sanitizeText, validateAiAdvisorPayload, enforceAiAdvisorRole } from '../../server/modules/ai-advisor/ai-advisor.security.mjs';

test('ai-advisor security: strips angle brackets and enforces role policy', () => {
  assert.equal(sanitizeText('<script>xss</script>hello'), 'scriptxss/scripthello');
  const { clean } = validateAiAdvisorPayload({ note: '<b>safe</b>' });
  assert.equal(clean.note, 'bsafe/b');
  assert.equal(enforceAiAdvisorRole({ role: 'admin' }), true);
  assert.throws(() => enforceAiAdvisorRole({ role: 'guest' }));
});
