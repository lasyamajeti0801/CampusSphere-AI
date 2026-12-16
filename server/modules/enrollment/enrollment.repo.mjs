export class EnrollmentRepository {
  constructor(db) {
    this.db = db;
  }

  getSection(sectionId) {
    return this.db.prepare('SELECT * FROM course_sections WHERE id = ?').get(sectionId) || null;
  }

  findEnrollment(studentUserId, sectionId) {
    return (
      this.db
        .prepare('SELECT * FROM enrollments WHERE student_user_id = ? AND section_id = ?')
        .get(studentUserId, sectionId) || null
    );
  }

  countActiveWaitlist(sectionId) {
    const row = this.db
      .prepare("SELECT COALESCE(MAX(waitlist_position), 0) AS max_pos FROM enrollments WHERE section_id = ? AND status = 'waitlisted'")
      .get(sectionId);
    return Number(row?.max_pos || 0);
  }

  upsertEnrollment({ studentUserId, sectionId, status, waitlistPosition = null }) {
    this.db
      .prepare(`INSERT INTO enrollments (student_user_id, section_id, status, waitlist_position)
                VALUES (?, ?, ?, ?)
                ON CONFLICT(student_user_id, section_id) DO UPDATE SET
                  status = excluded.status,
                  waitlist_position = excluded.waitlist_position,
                  updated_at = datetime('now')`)
      .run(studentUserId, sectionId, status, waitlistPosition);
    return this.findEnrollment(studentUserId, sectionId);
  }

  updateSectionCount(sectionId, delta) {
    this.db.prepare('UPDATE course_sections SET enrolled_count = MAX(0, enrolled_count + ?) WHERE id = ?').run(delta, sectionId);
  }

  nextWaitlisted(sectionId) {
    return (
      this.db
        .prepare("SELECT * FROM enrollments WHERE section_id = ? AND status = 'waitlisted' ORDER BY waitlist_position ASC, id ASC LIMIT 1")
        .get(sectionId) || null
    );
  }

  listStudentEnrollments(studentUserId) {
    return this.db
      .prepare(`SELECT e.*, s.section_code, s.room, c.code AS course_code, c.title AS course_title
                FROM enrollments e
                JOIN course_sections s ON s.id = e.section_id
                JOIN courses c ON c.id = s.course_id
                WHERE e.student_user_id = ?
                ORDER BY e.id DESC`)
      .all(studentUserId);
  }

  listAll() {
    return this.db
      .prepare(`SELECT e.*, u.full_name AS student_name, c.code AS course_code, s.section_code
                FROM enrollments e
                JOIN users u ON u.id = e.student_user_id
                JOIN course_sections s ON s.id = e.section_id
                JOIN courses c ON c.id = s.course_id
                ORDER BY e.id DESC LIMIT 100`)
      .all();
  }
}
