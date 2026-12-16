export class CalendarRepository {
  constructor(db) {
    this.db = db;
  }

  createEvent({ userId = null, title, eventType, startsAt, endsAt, location = '' }) {
    const res = this.db
      .prepare('INSERT INTO calendar_events (user_id, title, event_type, starts_at, ends_at, location) VALUES (?, ?, ?, ?, ?, ?)')
      .run(userId, title, eventType, startsAt, endsAt, location);
    return this.db.prepare('SELECT * FROM calendar_events WHERE id = ?').get(Number(res.lastInsertRowid));
  }

  listEvents(userId) {
    if (userId) {
      return this.db.prepare('SELECT * FROM calendar_events WHERE user_id = ? OR user_id IS NULL ORDER BY starts_at ASC').all(userId);
    }
    return this.db.prepare('SELECT * FROM calendar_events ORDER BY starts_at ASC LIMIT 100').all();
  }
}
