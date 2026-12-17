import test from 'node:test';
import assert from 'node:assert/strict';
import { sanitizeText, validateAssignmentsPayload, enforceAssignmentsRole } from '../../server/modules/assignments/assignments.security.mjs';

test('assignments security: strips angle brackets and enforces role policy', () => {
  assert.equal(sanitizeText('<script>xss</script>hello'), 'scriptxss/scripthello');
  const { clean } = validateAssignmentsPayload({ note: '<b>safe</b>' });
  assert.equal(clean.note, 'bsafe/b');
  assert.equal(enforceAssignmentsRole({ role: 'admin' }), true);
  assert.throws(() => enforceAssignmentsRole({ role: 'guest' }));
});
