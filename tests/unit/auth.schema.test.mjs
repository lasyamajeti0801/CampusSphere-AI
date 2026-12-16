import test from 'node:test';
import assert from 'node:assert/strict';
import { join } from 'node:path';
import { createDatabase } from '../../server/db/connection.mjs';
import { runMigrations } from '../../server/db/migrator.mjs';
import { AuthRepository } from '../../server/modules/auth/auth.repo.mjs';

test('auth schema: creates users, enforces unique email, and manages sessions', () => {
  const db = createDatabase(':memory:');
  runMigrations(db, join(process.cwd(), 'server', 'migrations'));
  const repo = new AuthRepository(db);

  const user = repo.createUser({
    email: 'Ada.Lovelace@campus.edu',
    passwordHash: 'salt:hash',
    fullName: 'Ada Lovelace',
    role: 'faculty',
  });
  assert.equal(user.email, 'ada.lovelace@campus.edu');
  assert.equal(user.role, 'faculty');

  assert.throws(() => {
    repo.createUser({
      email: 'ada.lovelace@campus.edu',
      passwordHash: 'salt:hash2',
      fullName: 'Duplicate',
    });
  });

  const session = repo.createSession({
    userId: user.id,
    refreshTokenHash: 'tok_hash_123',
    expiresAt: '2099-01-01 00:00:00',
  });
  assert.equal(session.user_id, user.id);
  assert.ok(repo.findActiveSession('tok_hash_123'));
  assert.equal(repo.revokeSession('tok_hash_123'), true);
  assert.equal(repo.findActiveSession('tok_hash_123'), null);
  db.close();
});
