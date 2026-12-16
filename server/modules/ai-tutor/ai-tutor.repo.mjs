export class AiTutorRepository {
  constructor(db) {
    this.db = db;
  }

  createSession({ studentUserId, courseId = null, topic, question, explanation, flashcards }) {
    const res = this.db
      .prepare(`INSERT INTO tutor_sessions (student_user_id, course_id, topic, question, explanation, flashcards_json)
                VALUES (?, ?, ?, ?, ?, ?)`)
      .run(studentUserId, courseId, topic, question, explanation, JSON.stringify(flashcards));
    const row = this.db.prepare('SELECT * FROM tutor_sessions WHERE id = ?').get(Number(res.lastInsertRowid));
    return { ...row, flashcards: JSON.parse(row.flashcards_json || '[]') };
  }

  listSessions(studentUserId) {
    const rows = studentUserId
      ? this.db.prepare('SELECT * FROM tutor_sessions WHERE student_user_id = ? ORDER BY id DESC').all(studentUserId)
      : this.db.prepare('SELECT * FROM tutor_sessions ORDER BY id DESC LIMIT 50').all();
    return rows.map((r) => ({ ...r, flashcards: JSON.parse(r.flashcards_json || '[]') }));
  }
}
