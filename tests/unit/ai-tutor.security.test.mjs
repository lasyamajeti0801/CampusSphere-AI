import test from 'node:test';
import assert from 'node:assert/strict';
import { sanitizeText, validateAiTutorPayload, enforceAiTutorRole } from '../../server/modules/ai-tutor/ai-tutor.security.mjs';

test('ai-tutor security: strips angle brackets and enforces role policy', () => {
  assert.equal(sanitizeText('<script>xss</script>hello'), 'scriptxss/scripthello');
  const { clean } = validateAiTutorPayload({ note: '<b>safe</b>' });
  assert.equal(clean.note, 'bsafe/b');
  assert.equal(enforceAiTutorRole({ role: 'admin' }), true);
  assert.throws(() => enforceAiTutorRole({ role: 'guest' }));
});
