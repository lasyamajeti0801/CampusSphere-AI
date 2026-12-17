import test from 'node:test';
import assert from 'node:assert/strict';
import { sanitizeText, validateAnalyticsPayload, enforceAnalyticsRole } from '../../server/modules/analytics/analytics.security.mjs';

test('analytics security: strips angle brackets and enforces role policy', () => {
  assert.equal(sanitizeText('<script>xss</script>hello'), 'scriptxss/scripthello');
  const { clean } = validateAnalyticsPayload({ note: '<b>safe</b>' });
  assert.equal(clean.note, 'bsafe/b');
  assert.equal(enforceAnalyticsRole({ role: 'admin' }), true);
  assert.throws(() => enforceAnalyticsRole({ role: 'guest' }));
});
