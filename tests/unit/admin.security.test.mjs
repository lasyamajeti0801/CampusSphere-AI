import test from 'node:test';
import assert from 'node:assert/strict';
import { sanitizeText, validateAdminPayload, enforceAdminRole } from '../../server/modules/admin/admin.security.mjs';

test('admin security: strips angle brackets and enforces role policy', () => {
  assert.equal(sanitizeText('<script>xss</script>hello'), 'scriptxss/scripthello');
  const { clean } = validateAdminPayload({ note: '<b>safe</b>' });
  assert.equal(clean.note, 'bsafe/b');
  assert.equal(enforceAdminRole({ role: 'admin' }), true);
  assert.throws(() => enforceAdminRole({ role: 'guest' }));
});
