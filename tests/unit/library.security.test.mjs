import test from 'node:test';
import assert from 'node:assert/strict';
import { sanitizeText, validateLibraryPayload, enforceLibraryRole } from '../../server/modules/library/library.security.mjs';

test('library security: strips angle brackets and enforces role policy', () => {
  assert.equal(sanitizeText('<script>xss</script>hello'), 'scriptxss/scripthello');
  const { clean } = validateLibraryPayload({ note: '<b>safe</b>' });
  assert.equal(clean.note, 'bsafe/b');
  assert.equal(enforceLibraryRole({ role: 'admin' }), true);
  assert.throws(() => enforceLibraryRole({ role: 'guest' }));
});
