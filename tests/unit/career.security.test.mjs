import test from 'node:test';
import assert from 'node:assert/strict';
import { sanitizeText, validateCareerPayload, enforceCareerRole } from '../../server/modules/career/career.security.mjs';

test('career security: strips angle brackets and enforces role policy', () => {
  assert.equal(sanitizeText('<script>xss</script>hello'), 'scriptxss/scripthello');
  const { clean } = validateCareerPayload({ note: '<b>safe</b>' });
  assert.equal(clean.note, 'bsafe/b');
  assert.equal(enforceCareerRole({ role: 'admin' }), true);
  assert.throws(() => enforceCareerRole({ role: 'guest' }));
});
