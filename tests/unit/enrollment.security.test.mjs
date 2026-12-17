import test from 'node:test';
import assert from 'node:assert/strict';
import { sanitizeText, validateEnrollmentPayload, enforceEnrollmentRole } from '../../server/modules/enrollment/enrollment.security.mjs';

test('enrollment security: strips angle brackets and enforces role policy', () => {
  assert.equal(sanitizeText('<script>xss</script>hello'), 'scriptxss/scripthello');
  const { clean } = validateEnrollmentPayload({ note: '<b>safe</b>' });
  assert.equal(clean.note, 'bsafe/b');
  assert.equal(enforceEnrollmentRole({ role: 'admin' }), true);
  assert.throws(() => enforceEnrollmentRole({ role: 'guest' }));
});
