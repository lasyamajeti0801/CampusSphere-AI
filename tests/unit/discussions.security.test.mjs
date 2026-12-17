import test from 'node:test';
import assert from 'node:assert/strict';
import { sanitizeText, validateDiscussionsPayload, enforceDiscussionsRole } from '../../server/modules/discussions/discussions.security.mjs';

test('discussions security: strips angle brackets and enforces role policy', () => {
  assert.equal(sanitizeText('<script>xss</script>hello'), 'scriptxss/scripthello');
  const { clean } = validateDiscussionsPayload({ note: '<b>safe</b>' });
  assert.equal(clean.note, 'bsafe/b');
  assert.equal(enforceDiscussionsRole({ role: 'admin' }), true);
  assert.throws(() => enforceDiscussionsRole({ role: 'guest' }));
});
