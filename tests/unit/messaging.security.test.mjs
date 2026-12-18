import test from 'node:test';
import assert from 'node:assert/strict';
import { sanitizeText, validateMessagingPayload, enforceMessagingRole } from '../../server/modules/messaging/messaging.security.mjs';

test('messaging security: strips angle brackets and enforces role policy', () => {
  assert.equal(sanitizeText('<script>xss</script>hello'), 'scriptxss/scripthello');
  const { clean } = validateMessagingPayload({ note: '<b>safe</b>' });
  assert.equal(clean.note, 'bsafe/b');
  assert.equal(enforceMessagingRole({ role: 'admin' }), true);
  assert.throws(() => enforceMessagingRole({ role: 'guest' }));
});
