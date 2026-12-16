import { NotificationsRepository } from './notifications.repo.mjs';
import { BadRequestError, NotFoundError } from '../../http/errors.mjs';

export class NotificationsService {
  constructor(db) {
    this.repo = new NotificationsRepository(db);
  }

  send({ userId, category = 'system', priority = 'normal', title, message }) {
    if (!userId || !title || !message) throw new BadRequestError('userId, title, and message are required');
    return this.repo.enqueue({ userId: Number(userId), category, priority, title: title.trim(), message: message.trim() });
  }

  list(userId) {
    return this.repo.list(userId ? Number(userId) : null);
  }

  markRead(id) {
    const item = this.repo.markRead(Number(id));
    if (!item) throw new NotFoundError('Notification not found');
    return item;
  }

  setPreferences(payload) {
    if (!payload.userId) throw new BadRequestError('userId is required');
    return this.repo.upsertPreferences({ ...payload, userId: Number(payload.userId) });
  }
}
