import test from 'node:test';
import assert from 'node:assert/strict';
import { sanitizeText, validateAuthPayload, enforceAuthRole } from '../../server/modules/auth/auth.security.mjs';

test('auth security: strips angle brackets and enforces role policy', () => {
  assert.equal(sanitizeText('<script>xss</script>hello'), 'scriptxss/scripthello');
  const { clean } = validateAuthPayload({ note: '<b>safe</b>' });
  assert.equal(clean.note, 'bsafe/b');
  assert.equal(enforceAuthRole({ role: 'admin' }), true);
  assert.throws(() => enforceAuthRole({ role: 'guest' }));
});
