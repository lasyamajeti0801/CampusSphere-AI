export class AuthRepository {
  constructor(db) {
    this.db = db;
  }

  createUser({ email, passwordHash, fullName, role = 'student' }) {
    const stmt = this.db.prepare(`
      INSERT INTO users (email, password_hash, full_name, role)
      VALUES (?, ?, ?, ?)
    `);
    const result = stmt.run(email.toLowerCase().trim(), passwordHash, fullName.trim(), role);
    return this.findUserById(Number(result.lastInsertRowid));
  }

  findUserById(id) {
    return (
      this.db
        .prepare(
          'SELECT id, email, full_name, role, status, mfa_enabled, last_login_at, created_at, updated_at FROM users WHERE id = ?',
        )
        .get(id) || null
    );
  }

  findUserAuthByEmail(email) {
    return (
      this.db
        .prepare(
          'SELECT id, email, password_hash, full_name, role, status, mfa_enabled FROM users WHERE email = ?',
        )
        .get(email.toLowerCase().trim()) || null
    );
  }

  listUsers({ role, limit = 50, offset = 0 } = {}) {
    if (role) {
      return this.db
        .prepare(
          'SELECT id, email, full_name, role, status, mfa_enabled, created_at FROM users WHERE role = ? ORDER BY id DESC LIMIT ? OFFSET ?',
        )
        .all(role, limit, offset);
    }
    return this.db
      .prepare(
        'SELECT id, email, full_name, role, status, mfa_enabled, created_at FROM users ORDER BY id DESC LIMIT ? OFFSET ?',
      )
      .all(limit, offset);
  }

  touchLastLogin(userId) {
    this.db
      .prepare("UPDATE users SET last_login_at = datetime('now'), updated_at = datetime('now') WHERE id = ?")
      .run(userId);
  }

  createSession({ userId, refreshTokenHash, userAgent = null, ipAddress = null, expiresAt }) {
    const res = this.db
      .prepare(
        'INSERT INTO auth_sessions (user_id, refresh_token_hash, user_agent, ip_address, expires_at) VALUES (?, ?, ?, ?, ?)',
      )
      .run(userId, refreshTokenHash, userAgent, ipAddress, expiresAt);
    return this.db.prepare('SELECT * FROM auth_sessions WHERE id = ?').get(Number(res.lastInsertRowid));
  }

  findActiveSession(refreshTokenHash) {
    return (
      this.db
        .prepare(
          "SELECT * FROM auth_sessions WHERE refresh_token_hash = ? AND revoked_at IS NULL AND expires_at > datetime('now')",
        )
        .get(refreshTokenHash) || null
    );
  }

  revokeSession(refreshTokenHash) {
    const res = this.db
      .prepare("UPDATE auth_sessions SET revoked_at = datetime('now') WHERE refresh_token_hash = ? AND revoked_at IS NULL")
      .run(refreshTokenHash);
    return res.changes > 0;
  }

  createPasswordReset({ userId, resetCodeHash, expiresAt }) {
    const res = this.db
      .prepare('INSERT INTO password_resets (user_id, reset_code_hash, expires_at) VALUES (?, ?, ?)')
      .run(userId, resetCodeHash, expiresAt);
    return this.db.prepare('SELECT * FROM password_resets WHERE id = ?').get(Number(res.lastInsertRowid));
  }
}
