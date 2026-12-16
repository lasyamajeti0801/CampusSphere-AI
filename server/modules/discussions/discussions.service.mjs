import { DiscussionsRepository } from './discussions.repo.mjs';
import { BadRequestError, NotFoundError } from '../../http/errors.mjs';

export class DiscussionsService {
  constructor(db) {
    this.repo = new DiscussionsRepository(db);
    this.db = db;
  }

  createThread({ courseId = null, authorUserId, title, body, tag = 'general' }) {
    if (!authorUserId || !title || !body) throw new BadRequestError('authorUserId, title, and body are required');
    return this.repo.createThread({
      courseId: courseId ? Number(courseId) : null,
      authorUserId: Number(authorUserId),
      title: title.trim(),
      body: body.trim(),
      tag,
    });
  }

  listThreads(courseId) {
    return this.repo.listThreads(courseId ? Number(courseId) : null);
  }

  addReply({ threadId, authorUserId, body }) {
    const tId = Number(threadId);
    if (!tId || !authorUserId || !body) throw new BadRequestError('threadId, authorUserId, and body are required');
    if (!this.db.prepare('SELECT id FROM discussion_threads WHERE id = ?').get(tId)) {
      throw new NotFoundError('Thread not found');
    }
    return this.repo.addReply({ threadId: tId, authorUserId: Number(authorUserId), body: body.trim() });
  }

  endorseReply(replyId) {
    const updated = this.repo.endorseReply(Number(replyId));
    if (!updated) throw new NotFoundError('Reply not found');
    return updated;
  }

  listReplies(threadId) {
    return this.repo.listReplies(Number(threadId));
  }
}
