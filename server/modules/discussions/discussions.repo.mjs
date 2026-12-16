export class DiscussionsRepository {
  constructor(db) {
    this.db = db;
  }

  createThread({ courseId = null, authorUserId, title, body, tag = 'general' }) {
    const res = this.db
      .prepare('INSERT INTO discussion_threads (course_id, author_user_id, title, body, tag) VALUES (?, ?, ?, ?, ?)')
      .run(courseId, authorUserId, title, body, tag);
    return this.db.prepare('SELECT * FROM discussion_threads WHERE id = ?').get(Number(res.lastInsertRowid));
  }

  listThreads(courseId) {
    if (courseId) {
      return this.db.prepare('SELECT * FROM discussion_threads WHERE course_id = ? ORDER BY id DESC').all(courseId);
    }
    return this.db.prepare('SELECT * FROM discussion_threads ORDER BY id DESC LIMIT 50').all();
  }

  addReply({ threadId, authorUserId, body }) {
    const res = this.db
      .prepare('INSERT INTO discussion_replies (thread_id, author_user_id, body) VALUES (?, ?, ?)')
      .run(threadId, authorUserId, body);
    return this.db.prepare('SELECT * FROM discussion_replies WHERE id = ?').get(Number(res.lastInsertRowid));
  }

  endorseReply(replyId) {
    this.db.prepare('UPDATE discussion_replies SET is_endorsed = 1 WHERE id = ?').run(replyId);
    const reply = this.db.prepare('SELECT * FROM discussion_replies WHERE id = ?').get(replyId);
    if (reply) {
      this.db.prepare('UPDATE discussion_threads SET is_resolved = 1 WHERE id = ?').run(reply.thread_id);
    }
    return reply;
  }

  listReplies(threadId) {
    return this.db.prepare('SELECT * FROM discussion_replies WHERE thread_id = ? ORDER BY is_endorsed DESC, id ASC').all(threadId);
  }
}
