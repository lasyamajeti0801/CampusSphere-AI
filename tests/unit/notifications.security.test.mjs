import test from 'node:test';
import assert from 'node:assert/strict';
import { sanitizeText, validateNotificationsPayload, enforceNotificationsRole } from '../../server/modules/notifications/notifications.security.mjs';

test('notifications security: strips angle brackets and enforces role policy', () => {
  assert.equal(sanitizeText('<script>xss</script>hello'), 'scriptxss/scripthello');
  const { clean } = validateNotificationsPayload({ note: '<b>safe</b>' });
  assert.equal(clean.note, 'bsafe/b');
  assert.equal(enforceNotificationsRole({ role: 'admin' }), true);
  assert.throws(() => enforceNotificationsRole({ role: 'guest' }));
});
