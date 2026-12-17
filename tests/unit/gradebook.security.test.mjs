import test from 'node:test';
import assert from 'node:assert/strict';
import { sanitizeText, validateGradebookPayload, enforceGradebookRole } from '../../server/modules/gradebook/gradebook.security.mjs';

test('gradebook security: strips angle brackets and enforces role policy', () => {
  assert.equal(sanitizeText('<script>xss</script>hello'), 'scriptxss/scripthello');
  const { clean } = validateGradebookPayload({ note: '<b>safe</b>' });
  assert.equal(clean.note, 'bsafe/b');
  assert.equal(enforceGradebookRole({ role: 'admin' }), true);
  assert.throws(() => enforceGradebookRole({ role: 'guest' }));
});
