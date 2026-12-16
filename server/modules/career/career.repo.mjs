export class CareerRepository {
  constructor(db) {
    this.db = db;
  }

  createOpportunity({ company, roleTitle, opportunityType = 'internship', requiredSkills = [], location = 'Remote' }) {
    const res = this.db
      .prepare('INSERT INTO career_opportunities (company, role_title, opportunity_type, required_skills_json, location) VALUES (?, ?, ?, ?, ?)')
      .run(company, roleTitle, opportunityType, JSON.stringify(requiredSkills), location);
    return this.findOpportunity(Number(res.lastInsertRowid));
  }

  findOpportunity(id) {
    const row = this.db.prepare('SELECT * FROM career_opportunities WHERE id = ?').get(id);
    return row ? { ...row, requiredSkills: JSON.parse(row.required_skills_json || '[]') } : null;
  }

  listOpportunities() {
    return this.db
      .prepare('SELECT * FROM career_opportunities ORDER BY id DESC')
      .all()
      .map((r) => ({ ...r, requiredSkills: JSON.parse(r.required_skills_json || '[]') }));
  }

  apply({ opportunityId, studentUserId, matchScore }) {
    this.db
      .prepare('INSERT OR REPLACE INTO career_applications (opportunity_id, student_user_id, match_score) VALUES (?, ?, ?)')
      .run(opportunityId, studentUserId, matchScore);
    return this.db
      .prepare('SELECT * FROM career_applications WHERE opportunity_id = ? AND student_user_id = ?')
      .get(opportunityId, studentUserId);
  }
}
