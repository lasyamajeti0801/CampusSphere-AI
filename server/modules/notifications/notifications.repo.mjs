export class NotificationsRepository {
  constructor(db) {
    this.db = db;
  }

  enqueue({ userId, category = 'system', priority = 'normal', title, message }) {
    const res = this.db
      .prepare('INSERT INTO notifications (user_id, category, priority, title, message) VALUES (?, ?, ?, ?, ?)')
      .run(userId, category, priority, title, message);
    return this.db.prepare('SELECT * FROM notifications WHERE id = ?').get(Number(res.lastInsertRowid));
  }

  list(userId) {
    if (userId) {
      return this.db.prepare('SELECT * FROM notifications WHERE user_id = ? ORDER BY id DESC').all(userId);
    }
    return this.db.prepare('SELECT * FROM notifications ORDER BY id DESC LIMIT 100').all();
  }

  markRead(id) {
    this.db.prepare('UPDATE notifications SET is_read = 1 WHERE id = ?').run(id);
    return this.db.prepare('SELECT * FROM notifications WHERE id = ?').get(id) || null;
  }

  upsertPreferences({ userId, inApp = 1, emailDigest = 1, digestFrequency = 'daily' }) {
    this.db
      .prepare(`INSERT INTO notification_preferences (user_id, in_app, email_digest, digest_frequency)
                VALUES (?, ?, ?, ?)
                ON CONFLICT(user_id) DO UPDATE SET
                  in_app = excluded.in_app,
                  email_digest = excluded.email_digest,
                  digest_frequency = excluded.digest_frequency`)
      .run(userId, inApp ? 1 : 0, emailDigest ? 1 : 0, digestFrequency);
    return this.db.prepare('SELECT * FROM notification_preferences WHERE user_id = ?').get(userId);
  }
}
