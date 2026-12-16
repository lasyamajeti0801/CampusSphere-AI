export class MessagingRepository {
  constructor(db) {
    this.db = db;
  }

  sendMessage({ senderUserId, recipientUserId = null, channelType = 'direct', subject = '', body }) {
    const res = this.db
      .prepare('INSERT INTO campus_messages (sender_user_id, recipient_user_id, channel_type, subject, body) VALUES (?, ?, ?, ?, ?)')
      .run(senderUserId, recipientUserId, channelType, subject, body);
    return this.db.prepare('SELECT * FROM campus_messages WHERE id = ?').get(Number(res.lastInsertRowid));
  }

  listInbox(userId) {
    if (userId) {
      return this.db
        .prepare("SELECT * FROM campus_messages WHERE recipient_user_id = ? OR channel_type = 'announcement' ORDER BY id DESC")
        .all(userId);
    }
    return this.db.prepare('SELECT * FROM campus_messages ORDER BY id DESC LIMIT 100').all();
  }

  markRead(messageId) {
    this.db.prepare("UPDATE campus_messages SET read_at = datetime('now') WHERE id = ? AND read_at IS NULL").run(messageId);
    return this.db.prepare('SELECT * FROM campus_messages WHERE id = ?').get(messageId) || null;
  }
}
