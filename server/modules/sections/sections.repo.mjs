export class SectionsRepository {
  constructor(db) {
    this.db = db;
  }

  createTerm({ code, name, startDate, endDate, isCurrent = 0 }) {
    const res = this.db
      .prepare('INSERT INTO academic_terms (code, name, start_date, end_date, is_current) VALUES (?, ?, ?, ?, ?)')
      .run(code.toUpperCase().trim(), name.trim(), startDate, endDate, isCurrent ? 1 : 0);
    return this.db.prepare('SELECT * FROM academic_terms WHERE id = ?').get(Number(res.lastInsertRowid));
  }

  listTerms() {
    return this.db.prepare('SELECT * FROM academic_terms ORDER BY start_date DESC').all();
  }

  findRoomSections(termId, room) {
    return this.db.prepare('SELECT * FROM course_sections WHERE term_id = ? AND room = ?').all(termId, room);
  }

  createSection({ termId, courseId, sectionCode, instructorUserId = null, room, daysPattern, startMinute, endMinute, capacity = 30 }) {
    const res = this.db
      .prepare(`INSERT INTO course_sections
        (term_id, course_id, section_code, instructor_user_id, room, days_pattern, start_minute, end_minute, capacity)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`)
      .run(termId, courseId, sectionCode, instructorUserId, room, daysPattern, startMinute, endMinute, capacity);
    return this.findById(Number(res.lastInsertRowid));
  }

  findById(id) {
    return this.db.prepare('SELECT * FROM course_sections WHERE id = ?').get(id) || null;
  }

  listSections({ termId, courseId } = {}) {
    const conds = [];
    const params = [];
    if (termId) { conds.push('s.term_id = ?'); params.push(termId); }
    if (courseId) { conds.push('s.course_id = ?'); params.push(courseId); }
    const where = conds.length ? `WHERE ${conds.join(' AND ')}` : '';
    return this.db
      .prepare(`SELECT s.*, c.code AS course_code, c.title AS course_title
                FROM course_sections s
                JOIN courses c ON c.id = s.course_id
                ${where}
                ORDER BY c.code, s.section_code`)
      .all(...params);
  }
}
