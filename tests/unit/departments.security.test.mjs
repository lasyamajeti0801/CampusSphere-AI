import test from 'node:test';
import assert from 'node:assert/strict';
import { sanitizeText, validateDepartmentsPayload, enforceDepartmentsRole } from '../../server/modules/departments/departments.security.mjs';

test('departments security: strips angle brackets and enforces role policy', () => {
  assert.equal(sanitizeText('<script>xss</script>hello'), 'scriptxss/scripthello');
  const { clean } = validateDepartmentsPayload({ note: '<b>safe</b>' });
  assert.equal(clean.note, 'bsafe/b');
  assert.equal(enforceDepartmentsRole({ role: 'admin' }), true);
  assert.throws(() => enforceDepartmentsRole({ role: 'guest' }));
});
