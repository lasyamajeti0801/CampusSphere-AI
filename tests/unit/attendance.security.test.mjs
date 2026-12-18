import test from 'node:test';
import assert from 'node:assert/strict';
import { sanitizeText, validateAttendancePayload, enforceAttendanceRole } from '../../server/modules/attendance/attendance.security.mjs';

test('attendance security: strips angle brackets and enforces role policy', () => {
  assert.equal(sanitizeText('<script>xss</script>hello'), 'scriptxss/scripthello');
  const { clean } = validateAttendancePayload({ note: '<b>safe</b>' });
  assert.equal(clean.note, 'bsafe/b');
  assert.equal(enforceAttendanceRole({ role: 'admin' }), true);
  assert.throws(() => enforceAttendanceRole({ role: 'guest' }));
});
