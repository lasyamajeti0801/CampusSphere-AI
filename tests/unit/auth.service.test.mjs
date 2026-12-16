import test from 'node:test';
import assert from 'node:assert/strict';
import { join } from 'node:path';
import { createDatabase } from '../../server/db/connection.mjs';
import { runMigrations } from '../../server/db/migrator.mjs';
import { loadConfig } from '../../server/config.mjs';
import { AuthService } from '../../server/modules/auth/auth.service.mjs';

test('auth service: register, login, refresh, and logout lifecycle', () => {
  const db = createDatabase(':memory:');
  runMigrations(db, join(process.cwd(), 'server', 'migrations'));
  const service = new AuthService(db, loadConfig({ tokenSecret: 'unit-secret' }));

  const { user } = service.register({
    email: 'grace.hopper@campus.edu',
    password: 'CompilerPassword1!',
    fullName: 'Grace Hopper',
    role: 'faculty',
  });
  assert.equal(user.email, 'grace.hopper@campus.edu');

  const loginRes = service.login({
    email: 'grace.hopper@campus.edu',
    password: 'CompilerPassword1!',
  });
  assert.ok(loginRes.accessToken);
  assert.ok(loginRes.refreshToken);

  const refreshed = service.refresh({ refreshToken: loginRes.refreshToken });
  assert.ok(refreshed.accessToken);
  assert.equal(refreshed.user.id, user.id);

  const out = service.logout({ refreshToken: loginRes.refreshToken });
  assert.equal(out.revoked, true);
  assert.throws(() => service.refresh({ refreshToken: loginRes.refreshToken }));
  db.close();
});
