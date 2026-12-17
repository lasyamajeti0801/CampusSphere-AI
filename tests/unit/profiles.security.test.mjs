import test from 'node:test';
import assert from 'node:assert/strict';
import { sanitizeText, validateProfilesPayload, enforceProfilesRole } from '../../server/modules/profiles/profiles.security.mjs';

test('profiles security: strips angle brackets and enforces role policy', () => {
  assert.equal(sanitizeText('<script>xss</script>hello'), 'scriptxss/scripthello');
  const { clean } = validateProfilesPayload({ note: '<b>safe</b>' });
  assert.equal(clean.note, 'bsafe/b');
  assert.equal(enforceProfilesRole({ role: 'admin' }), true);
  assert.throws(() => enforceProfilesRole({ role: 'guest' }));
});
