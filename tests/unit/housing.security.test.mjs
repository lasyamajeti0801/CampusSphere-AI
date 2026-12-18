import test from 'node:test';
import assert from 'node:assert/strict';
import { sanitizeText, validateHousingPayload, enforceHousingRole } from '../../server/modules/housing/housing.security.mjs';

test('housing security: strips angle brackets and enforces role policy', () => {
  assert.equal(sanitizeText('<script>xss</script>hello'), 'scriptxss/scripthello');
  const { clean } = validateHousingPayload({ note: '<b>safe</b>' });
  assert.equal(clean.note, 'bsafe/b');
  assert.equal(enforceHousingRole({ role: 'admin' }), true);
  assert.throws(() => enforceHousingRole({ role: 'guest' }));
});
