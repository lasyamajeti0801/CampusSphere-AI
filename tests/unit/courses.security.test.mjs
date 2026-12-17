import test from 'node:test';
import assert from 'node:assert/strict';
import { sanitizeText, validateCoursesPayload, enforceCoursesRole } from '../../server/modules/courses/courses.security.mjs';

test('courses security: strips angle brackets and enforces role policy', () => {
  assert.equal(sanitizeText('<script>xss</script>hello'), 'scriptxss/scripthello');
  const { clean } = validateCoursesPayload({ note: '<b>safe</b>' });
  assert.equal(clean.note, 'bsafe/b');
  assert.equal(enforceCoursesRole({ role: 'admin' }), true);
  assert.throws(() => enforceCoursesRole({ role: 'guest' }));
});
