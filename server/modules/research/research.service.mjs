import { ResearchRepository } from './research.repo.mjs';
import { BadRequestError, NotFoundError } from '../../http/errors.mjs';

export class ResearchService {
  constructor(db) {
    this.repo = new ResearchRepository(db);
    this.db = db;
  }

  createLab(payload) {
    if (!payload.name || !payload.focusArea) throw new BadRequestError('name and focusArea are required');
    return this.repo.createLab({
      name: payload.name.trim(),
      piUserId: payload.piUserId ? Number(payload.piUserId) : null,
      focusArea: payload.focusArea.trim(),
      grantBudgetCents: Number(payload.grantBudgetCents ?? 0),
    });
  }

  listLabs() {
    return this.repo.listLabs();
  }

  addMilestone({ labId, title, status = 'planned', dueDate }) {
    if (!labId || !title || !dueDate) throw new BadRequestError('labId, title, and dueDate are required');
    if (!this.db.prepare('SELECT id FROM research_labs WHERE id = ?').get(Number(labId))) {
      throw new NotFoundError('Research lab not found');
    }
    return this.repo.addMilestone({ labId: Number(labId), title: title.trim(), status, dueDate });
  }
}
