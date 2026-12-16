export class AttendanceRepository {
  constructor(db) {
    this.db = db;
  }

  createSession({ sectionId, sessionDate, checkinCode, topic = '' }) {
    const res = this.db
      .prepare('INSERT INTO attendance_sessions (section_id, session_date, checkin_code, topic) VALUES (?, ?, ?, ?)')
      .run(sectionId, sessionDate, checkinCode, topic);
    return this.db.prepare('SELECT * FROM attendance_sessions WHERE id = ?').get(Number(res.lastInsertRowid));
  }

  findSession(id) {
    return this.db.prepare('SELECT * FROM attendance_sessions WHERE id = ?').get(id) || null;
  }

  recordCheckin({ sessionId, studentUserId, status = 'present' }) {
    this.db
      .prepare(`INSERT INTO attendance_records (session_id, student_user_id, status)
                VALUES (?, ?, ?)
                ON CONFLICT(session_id, student_user_id) DO UPDATE SET status = excluded.status, checked_in_at = datetime('now')`)
      .run(sessionId, studentUserId, status);
    return this.db
      .prepare('SELECT * FROM attendance_records WHERE session_id = ? AND student_user_id = ?')
      .get(sessionId, studentUserId);
  }

  getStudentSummary(studentUserId, sectionId) {
    const totalRow = this.db.prepare('SELECT COUNT(*) AS cnt FROM attendance_sessions WHERE section_id = ?').get(sectionId);
    const presentRow = this.db
      .prepare(`SELECT COUNT(*) AS cnt FROM attendance_records ar
                JOIN attendance_sessions s ON s.id = ar.session_id
                WHERE ar.student_user_id = ? AND s.section_id = ? AND ar.status IN ('present', 'late', 'excused')`)
      .get(studentUserId, sectionId);
    return { totalSessions: Number(totalRow?.cnt || 0), attended: Number(presentRow?.cnt || 0) };
  }

  listSessions(sectionId) {
    if (sectionId) {
      return this.db.prepare('SELECT * FROM attendance_sessions WHERE section_id = ? ORDER BY session_date DESC').all(sectionId);
    }
    return this.db.prepare('SELECT * FROM attendance_sessions ORDER BY id DESC LIMIT 100').all();
  }
}
