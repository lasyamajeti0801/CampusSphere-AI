import test from 'node:test';
import assert from 'node:assert/strict';
import { sanitizeText, validateCalendarPayload, enforceCalendarRole } from '../../server/modules/calendar/calendar.security.mjs';

test('calendar security: strips angle brackets and enforces role policy', () => {
  assert.equal(sanitizeText('<script>xss</script>hello'), 'scriptxss/scripthello');
  const { clean } = validateCalendarPayload({ note: '<b>safe</b>' });
  assert.equal(clean.note, 'bsafe/b');
  assert.equal(enforceCalendarRole({ role: 'admin' }), true);
  assert.throws(() => enforceCalendarRole({ role: 'guest' }));
});
