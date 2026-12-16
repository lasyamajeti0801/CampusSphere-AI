export class ProfilesRepository {
  constructor(db) {
    this.db = db;
  }

  upsertProfile({ userId, displayName, classification, cohortYear = null, majorOrTitle = 'Undeclared', bio = '', skills = [], officeLocation = null }) {
    this.db
      .prepare(
        `INSERT INTO campus_profiles (user_id, display_name, classification, cohort_year, major_or_title, bio, skills_json, office_location)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?)
         ON CONFLICT(user_id) DO UPDATE SET
           display_name = excluded.display_name,
           classification = excluded.classification,
           cohort_year = excluded.cohort_year,
           major_or_title = excluded.major_or_title,
           bio = excluded.bio,
           skills_json = excluded.skills_json,
           office_location = excluded.office_location,
           updated_at = datetime('now')`,
      )
      .run(userId, displayName, classification, cohortYear, majorOrTitle, bio, JSON.stringify(skills), officeLocation);
    return this.findByUserId(userId);
  }

  findByUserId(userId) {
    const row = this.db.prepare('SELECT * FROM campus_profiles WHERE user_id = ?').get(userId);
    return row ? { ...row, skills: JSON.parse(row.skills_json || '[]') } : null;
  }

  searchProfiles({ classification, q, limit = 50, offset = 0 } = {}) {
    const conditions = [];
    const params = [];
    if (classification) {
      conditions.push('classification = ?');
      params.push(classification);
    }
    if (q) {
      conditions.push('(display_name LIKE ? OR major_or_title LIKE ? OR skills_json LIKE ?)');
      const term = `%${q}%`;
      params.push(term, term, term);
    }
    const where = conditions.length ? `WHERE ${conditions.join(' AND ')}` : '';
    const rows = this.db
      .prepare(`SELECT * FROM campus_profiles ${where} ORDER BY display_name ASC LIMIT ? OFFSET ?`)
      .all(...params, limit, offset);
    return rows.map((r) => ({ ...r, skills: JSON.parse(r.skills_json || '[]') }));
  }
}
