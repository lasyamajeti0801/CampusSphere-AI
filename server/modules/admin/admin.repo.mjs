export class AdminRepository {
  constructor(db) {
    this.db = db;
  }

  appendAudit({ actorUserId = null, action, resource, metadata = {} }) {
    const res = this.db
      .prepare('INSERT INTO audit_logs (actor_user_id, action, resource, metadata_json) VALUES (?, ?, ?, ?)')
      .run(actorUserId, action, resource, JSON.stringify(metadata));
    return this.db.prepare('SELECT * FROM audit_logs WHERE id = ?').get(Number(res.lastInsertRowid));
  }

  listAudits(limit = 50) {
    return this.db.prepare('SELECT * FROM audit_logs ORDER BY id DESC LIMIT ?').all(limit);
  }

  setFeatureFlag({ key, enabled, description = '' }) {
    this.db
      .prepare(`INSERT INTO feature_flags (key, enabled, description)
                VALUES (?, ?, ?)
                ON CONFLICT(key) DO UPDATE SET enabled = excluded.enabled, description = excluded.description, updated_at = datetime('now')`)
      .run(key, enabled ? 1 : 0, description);
    return this.db.prepare('SELECT * FROM feature_flags WHERE key = ?').get(key);
  }

  listFeatureFlags() {
    return this.db.prepare('SELECT * FROM feature_flags ORDER BY key ASC').all();
  }
}
