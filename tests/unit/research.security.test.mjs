import test from 'node:test';
import assert from 'node:assert/strict';
import { sanitizeText, validateResearchPayload, enforceResearchRole } from '../../server/modules/research/research.security.mjs';

test('research security: strips angle brackets and enforces role policy', () => {
  assert.equal(sanitizeText('<script>xss</script>hello'), 'scriptxss/scripthello');
  const { clean } = validateResearchPayload({ note: '<b>safe</b>' });
  assert.equal(clean.note, 'bsafe/b');
  assert.equal(enforceResearchRole({ role: 'admin' }), true);
  assert.throws(() => enforceResearchRole({ role: 'guest' }));
});
