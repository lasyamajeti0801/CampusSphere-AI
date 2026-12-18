import test from 'node:test';
import assert from 'node:assert/strict';
import { sanitizeText, validateSectionsPayload, enforceSectionsRole } from '../../server/modules/sections/sections.security.mjs';

test('sections security: strips angle brackets and enforces role policy', () => {
  assert.equal(sanitizeText('<script>xss</script>hello'), 'scriptxss/scripthello');
  const { clean } = validateSectionsPayload({ note: '<b>safe</b>' });
  assert.equal(clean.note, 'bsafe/b');
  assert.equal(enforceSectionsRole({ role: 'admin' }), true);
  assert.throws(() => enforceSectionsRole({ role: 'guest' }));
});
