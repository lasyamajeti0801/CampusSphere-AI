import { RbacRepository } from './rbac.repo.mjs';
import { BadRequestError, NotFoundError } from '../../http/errors.mjs';

export class RbacService {
  constructor(db) {
    this.repo = new RbacRepository(db);
    this.db = db;
  }

  definePermission({ code, resource, action, description = '' }) {
    if (!code || !resource || !action) {
      throw new BadRequestError('code, resource, and action are required');
    }
    return this.repo.definePermission({ code: code.trim(), resource: resource.trim(), action: action.trim(), description });
  }

  listPermissions() {
    return this.repo.listPermissions();
  }

  assignRolePermission({ role, permissionCode, scope = 'campus' }) {
    if (!role || !permissionCode) {
      throw new BadRequestError('role and permissionCode are required');
    }
    const exists = this.db.prepare('SELECT code FROM rbac_permissions WHERE code = ?').get(permissionCode);
    if (!exists) {
      throw new NotFoundError(`Permission not found: ${permissionCode}`);
    }
    return this.repo.assignRolePermission({ role, permissionCode, scope });
  }

  listRolePermissions(role) {
    return this.repo.listRolePermissions(role);
  }

  setUserOverride({ userId, permissionCode, effect, reason }) {
    if (!userId || !permissionCode || !['allow', 'deny'].includes(effect)) {
      throw new BadRequestError('userId, permissionCode, and valid effect (allow|deny) are required');
    }
    return this.repo.setUserOverride({ userId: Number(userId), permissionCode, effect, reason });
  }

  evaluateAccess({ userId, role, permissionCode }) {
    if (!permissionCode) throw new BadRequestError('permissionCode is required');
    if (userId) {
      const override = this.repo.getUserOverride(Number(userId), permissionCode);
      if (override) {
        return { allowed: override.effect === 'allow', source: 'user_override', effect: override.effect };
      }
    }
    const rolePerms = this.repo.listRolePermissions(role);
    const matched = rolePerms.some((p) => p.permission_code === permissionCode);
    return { allowed: matched, source: matched ? 'role_binding' : 'default_deny', role };
  }
}
