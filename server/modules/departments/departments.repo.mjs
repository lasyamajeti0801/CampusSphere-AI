export class DepartmentsRepository {
  constructor(db) {
    this.db = db;
  }

  createDepartment({ code, name, school, chairUserId = null, building = null }) {
    const res = this.db
      .prepare('INSERT INTO departments (code, name, school, chair_user_id, building) VALUES (?, ?, ?, ?, ?)')
      .run(code.toUpperCase().trim(), name.trim(), school.trim(), chairUserId, building);
    return this.db.prepare('SELECT * FROM departments WHERE id = ?').get(Number(res.lastInsertRowid));
  }

  listDepartments() {
    return this.db
      .prepare(`SELECT d.*, COUNT(p.id) AS program_count
                FROM departments d
                LEFT JOIN degree_programs p ON p.department_id = d.id
                GROUP BY d.id
                ORDER BY d.code ASC`)
      .all();
  }

  createProgram({ departmentId, code, title, degreeLevel, requiredCredits = 120 }) {
    const res = this.db
      .prepare('INSERT INTO degree_programs (department_id, code, title, degree_level, required_credits) VALUES (?, ?, ?, ?, ?)')
      .run(departmentId, code.toUpperCase().trim(), title.trim(), degreeLevel, requiredCredits);
    return this.db.prepare('SELECT * FROM degree_programs WHERE id = ?').get(Number(res.lastInsertRowid));
  }

  listPrograms(departmentId = null) {
    if (departmentId) {
      return this.db.prepare('SELECT * FROM degree_programs WHERE department_id = ? ORDER BY code ASC').all(departmentId);
    }
    return this.db.prepare('SELECT * FROM degree_programs ORDER BY code ASC').all();
  }
}
