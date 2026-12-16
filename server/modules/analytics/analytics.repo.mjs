export class AnalyticsRepository {
  constructor(db) {
    this.db = db;
  }

  saveAssessment({ studentUserId, riskScore, riskTier, factors }) {
    const res = this.db
      .prepare('INSERT INTO retention_assessments (student_user_id, risk_score, risk_tier, factors_json) VALUES (?, ?, ?, ?)')
      .run(studentUserId, riskScore, riskTier, JSON.stringify(factors));
    const row = this.db.prepare('SELECT * FROM retention_assessments WHERE id = ?').get(Number(res.lastInsertRowid));
    return { ...row, factors: JSON.parse(row.factors_json || '[]') };
  }

  listAssessments() {
    return this.db
      .prepare('SELECT * FROM retention_assessments ORDER BY id DESC LIMIT 100')
      .all()
      .map((r) => ({ ...r, factors: JSON.parse(r.factors_json || '[]') }));
  }

  getCampusOverview() {
    const users = this.db.prepare('SELECT COUNT(*) AS cnt FROM users').get().cnt;
    const courses = this.db.prepare('SELECT COUNT(*) AS cnt FROM courses').get().cnt;
    const enrollments = this.db.prepare("SELECT COUNT(*) AS cnt FROM enrollments WHERE status = 'enrolled'").get().cnt;
    return { totalUsers: Number(users), totalCourses: Number(courses), activeEnrollments: Number(enrollments) };
  }
}
