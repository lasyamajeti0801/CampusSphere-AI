import test from 'node:test';
import assert from 'node:assert/strict';
import { sanitizeText, validateLmsContentPayload, enforceLmsContentRole } from '../../server/modules/lms-content/lms-content.security.mjs';

test('lms-content security: strips angle brackets and enforces role policy', () => {
  assert.equal(sanitizeText('<script>xss</script>hello'), 'scriptxss/scripthello');
  const { clean } = validateLmsContentPayload({ note: '<b>safe</b>' });
  assert.equal(clean.note, 'bsafe/b');
  assert.equal(enforceLmsContentRole({ role: 'admin' }), true);
  assert.throws(() => enforceLmsContentRole({ role: 'guest' }));
});
