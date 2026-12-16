export class ResearchRepository {
  constructor(db) {
    this.db = db;
  }

  createLab({ name, piUserId = null, focusArea, grantBudgetCents = 0 }) {
    const res = this.db
      .prepare('INSERT INTO research_labs (name, pi_user_id, focus_area, grant_budget_cents) VALUES (?, ?, ?, ?)')
      .run(name, piUserId, focusArea, grantBudgetCents);
    return this.db.prepare('SELECT * FROM research_labs WHERE id = ?').get(Number(res.lastInsertRowid));
  }

  listLabs() {
    return this.db.prepare('SELECT * FROM research_labs ORDER BY id DESC').all();
  }

  addMilestone({ labId, title, status = 'planned', dueDate }) {
    const res = this.db
      .prepare('INSERT INTO research_milestones (lab_id, title, status, due_date) VALUES (?, ?, ?, ?)')
      .run(labId, title, status, dueDate);
    return this.db.prepare('SELECT * FROM research_milestones WHERE id = ?').get(Number(res.lastInsertRowid));
  }
}
