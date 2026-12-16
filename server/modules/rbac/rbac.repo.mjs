export class RbacRepository {
  constructor(db) {
    this.db = db;
  }

  definePermission({ code, resource, action, description }) {
    this.db
      .prepare('INSERT OR IGNORE INTO rbac_permissions (code, resource, action, description) VALUES (?, ?, ?, ?)')
      .run(code, resource, action, description);
    return this.db.prepare('SELECT * FROM rbac_permissions WHERE code = ?').get(code);
  }

  listPermissions() {
    return this.db.prepare('SELECT * FROM rbac_permissions ORDER BY code ASC').all();
  }

  assignRolePermission({ role, permissionCode, scope = 'campus' }) {
    this.db
      .prepare('INSERT OR IGNORE INTO rbac_role_permissions (role, permission_code, scope) VALUES (?, ?, ?)')
      .run(role, permissionCode, scope);
    return this.db
      .prepare('SELECT * FROM rbac_role_permissions WHERE role = ? AND permission_code = ? AND scope = ?')
      .get(role, permissionCode, scope);
  }

  listRolePermissions(role) {
    if (role) {
      return this.db.prepare('SELECT * FROM rbac_role_permissions WHERE role = ? ORDER BY permission_code ASC').all(role);
    }
    return this.db.prepare('SELECT * FROM rbac_role_permissions ORDER BY role, permission_code').all();
  }

  setUserOverride({ userId, permissionCode, effect, reason = '' }) {
    this.db
      .prepare(
        'INSERT INTO rbac_user_overrides (user_id, permission_code, effect, reason) VALUES (?, ?, ?, ?) ON CONFLICT(user_id, permission_code) DO UPDATE SET effect = excluded.effect, reason = excluded.reason',
      )
      .run(userId, permissionCode, effect, reason);
    return this.db
      .prepare('SELECT * FROM rbac_user_overrides WHERE user_id = ? AND permission_code = ?')
      .get(userId, permissionCode);
  }

  getUserOverride(userId, permissionCode) {
    return (
      this.db
        .prepare('SELECT * FROM rbac_user_overrides WHERE user_id = ? AND permission_code = ?')
        .get(userId, permissionCode) || null
    );
  }
}
