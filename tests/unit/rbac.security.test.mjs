import test from 'node:test';
import assert from 'node:assert/strict';
import { sanitizeText, validateRbacPayload, enforceRbacRole } from '../../server/modules/rbac/rbac.security.mjs';

test('rbac security: strips angle brackets and enforces role policy', () => {
  assert.equal(sanitizeText('<script>xss</script>hello'), 'scriptxss/scripthello');
  const { clean } = validateRbacPayload({ note: '<b>safe</b>' });
  assert.equal(clean.note, 'bsafe/b');
  assert.equal(enforceRbacRole({ role: 'admin' }), true);
  assert.throws(() => enforceRbacRole({ role: 'guest' }));
});
