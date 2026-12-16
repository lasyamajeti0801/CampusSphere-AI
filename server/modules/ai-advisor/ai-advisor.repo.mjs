export class AiAdvisorRepository {
  constructor(db) {
    this.db = db;
  }

  savePlan({ studentUserId, targetProgramId = null, careerGoal, recommendedCourses, creditLoad, aiRationale }) {
    const res = this.db
      .prepare(`INSERT INTO advisor_plans (student_user_id, target_program_id, career_goal, recommended_courses_json, credit_load, ai_rationale)
                VALUES (?, ?, ?, ?, ?, ?)`)
      .run(studentUserId, targetProgramId, careerGoal, JSON.stringify(recommendedCourses), creditLoad, aiRationale);
    return this.findById(Number(res.lastInsertRowid));
  }

  findById(id) {
    const row = this.db.prepare('SELECT * FROM advisor_plans WHERE id = ?').get(id);
    return row ? { ...row, recommendedCourses: JSON.parse(row.recommended_courses_json || '[]') } : null;
  }

  listPlans(studentUserId) {
    const rows = studentUserId
      ? this.db.prepare('SELECT * FROM advisor_plans WHERE student_user_id = ? ORDER BY id DESC').all(studentUserId)
      : this.db.prepare('SELECT * FROM advisor_plans ORDER BY id DESC LIMIT 50').all();
    return rows.map((r) => ({ ...r, recommendedCourses: JSON.parse(r.recommended_courses_json || '[]') }));
  }

  getCatalogForAdvice() {
    return this.db.prepare('SELECT id, code, title, description, credits, level FROM courses WHERE is_active = 1 ORDER BY level ASC').all();
  }
}
