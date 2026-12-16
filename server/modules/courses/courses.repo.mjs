export class CoursesRepository {
  constructor(db) {
    this.db = db;
  }

  createCourse({ departmentId, code, title, description = '', credits = 3, level = 100 }) {
    const res = this.db
      .prepare('INSERT INTO courses (department_id, code, title, description, credits, level) VALUES (?, ?, ?, ?, ?, ?)')
      .run(departmentId, code.toUpperCase().trim(), title.trim(), description, credits, level);
    return this.findById(Number(res.lastInsertRowid));
  }

  findById(id) {
    return this.db.prepare('SELECT * FROM courses WHERE id = ?').get(id) || null;
  }

  listCourses({ departmentId, q } = {}) {
    const conds = ['is_active = 1'];
    const params = [];
    if (departmentId) {
      conds.push('department_id = ?');
      params.push(departmentId);
    }
    if (q) {
      conds.push('(code LIKE ? OR title LIKE ?)');
      params.push(`%${q}%`, `%${q}%`);
    }
    return this.db.prepare(`SELECT * FROM courses WHERE ${conds.join(' AND ')} ORDER BY code ASC`).all(...params);
  }

  addPrerequisite({ courseId, prereqCourseId, minGrade = 'C' }) {
    this.db
      .prepare('INSERT OR IGNORE INTO course_prerequisites (course_id, prereq_course_id, min_grade) VALUES (?, ?, ?)')
      .run(courseId, prereqCourseId, minGrade);
    return this.listPrerequisites(courseId);
  }

  listPrerequisites(courseId) {
    return this.db
      .prepare(`SELECT cp.*, c.code, c.title
                FROM course_prerequisites cp
                JOIN courses c ON c.id = cp.prereq_course_id
                WHERE cp.course_id = ?`)
      .all(courseId);
  }

  getAllEdges() {
    return this.db.prepare('SELECT course_id, prereq_course_id FROM course_prerequisites').all();
  }
}
