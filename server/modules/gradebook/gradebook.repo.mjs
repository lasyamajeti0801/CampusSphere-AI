export class GradebookRepository {
  constructor(db) {
    this.db = db;
  }

  recordGrade({ studentUserId, sectionId, numericScore, letterGrade, gradePoints, credits }) {
    this.db
      .prepare(`INSERT INTO course_grades (student_user_id, section_id, numeric_score, letter_grade, grade_points, credits)
                VALUES (?, ?, ?, ?, ?, ?)
                ON CONFLICT(student_user_id, section_id) DO UPDATE SET
                  numeric_score = excluded.numeric_score,
                  letter_grade = excluded.letter_grade,
                  grade_points = excluded.grade_points,
                  credits = excluded.credits,
                  published_at = datetime('now')`)
      .run(studentUserId, sectionId, numericScore, letterGrade, gradePoints, credits);
    return this.db
      .prepare('SELECT * FROM course_grades WHERE student_user_id = ? AND section_id = ?')
      .get(studentUserId, sectionId);
  }

  listStudentGrades(studentUserId) {
    return this.db
      .prepare(`SELECT g.*, c.code AS course_code, c.title AS course_title
                FROM course_grades g
                JOIN course_sections s ON s.id = g.section_id
                JOIN courses c ON c.id = s.course_id
                WHERE g.student_user_id = ?
                ORDER BY g.id DESC`)
      .all(studentUserId);
  }

  listAll() {
    return this.db.prepare('SELECT * FROM course_grades ORDER BY id DESC LIMIT 100').all();
  }
}
