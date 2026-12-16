import { MessagingRepository } from './messaging.repo.mjs';
import { BadRequestError, NotFoundError } from '../../http/errors.mjs';

export class MessagingService {
  constructor(db) {
    this.repo = new MessagingRepository(db);
  }

  sendMessage({ senderUserId, recipientUserId = null, channelType = 'direct', subject = '', body }) {
    if (!senderUserId || !body) throw new BadRequestError('senderUserId and body are required');
    if (channelType === 'direct' && !recipientUserId) {
      throw new BadRequestError('recipientUserId is required for direct messages');
    }
    return this.repo.sendMessage({
      senderUserId: Number(senderUserId),
      recipientUserId: recipientUserId ? Number(recipientUserId) : null,
      channelType,
      subject: subject.trim(),
      body: body.trim(),
    });
  }

  listInbox(userId) {
    return this.repo.listInbox(userId ? Number(userId) : null);
  }

  markRead(messageId) {
    const msg = this.repo.markRead(Number(messageId));
    if (!msg) throw new NotFoundError('Message not found');
    return msg;
  }
}
