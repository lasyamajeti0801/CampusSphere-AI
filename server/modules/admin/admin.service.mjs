import { AdminRepository } from './admin.repo.mjs';
import { BadRequestError } from '../../http/errors.mjs';

export class AdminService {
  constructor(db) {
    this.repo = new AdminRepository(db);
  }

  recordAudit({ actorUserId = null, action, resource, metadata = {} }) {
    if (!action || !resource) throw new BadRequestError('action and resource are required');
    return this.repo.appendAudit({ actorUserId: actorUserId ? Number(actorUserId) : null, action, resource, metadata });
  }

  listAudits(limit) {
    return this.repo.listAudits(limit ? Number(limit) : 50);
  }

  setFeatureFlag({ key, enabled, description = '' }) {
    if (!key) throw new BadRequestError('Feature flag key is required');
    return this.repo.setFeatureFlag({ key: key.trim(), enabled: Boolean(enabled), description });
  }

  listFeatureFlags() {
    return this.repo.listFeatureFlags();
  }
}
