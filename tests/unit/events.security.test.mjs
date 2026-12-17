import test from 'node:test';
import assert from 'node:assert/strict';
import { sanitizeText, validateEventsPayload, enforceEventsRole } from '../../server/modules/events/events.security.mjs';

test('events security: strips angle brackets and enforces role policy', () => {
  assert.equal(sanitizeText('<script>xss</script>hello'), 'scriptxss/scripthello');
  const { clean } = validateEventsPayload({ note: '<b>safe</b>' });
  assert.equal(clean.note, 'bsafe/b');
  assert.equal(enforceEventsRole({ role: 'admin' }), true);
  assert.throws(() => enforceEventsRole({ role: 'guest' }));
});
