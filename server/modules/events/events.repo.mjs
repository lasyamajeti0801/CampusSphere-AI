export class EventsRepository {
  constructor(db) {
    this.db = db;
  }

  createClub({ name, category = 'academic', presidentUserId = null, description = '' }) {
    const res = this.db
      .prepare('INSERT INTO campus_clubs (name, category, president_user_id, description) VALUES (?, ?, ?, ?)')
      .run(name, category, presidentUserId, description);
    return this.db.prepare('SELECT * FROM campus_clubs WHERE id = ?').get(Number(res.lastInsertRowid));
  }

  createEvent({ clubId = null, title, location, eventDate, capacity = 100 }) {
    const res = this.db
      .prepare('INSERT INTO campus_events (club_id, title, location, event_date, capacity) VALUES (?, ?, ?, ?, ?)')
      .run(clubId, title, location, eventDate, capacity);
    return this.db.prepare('SELECT * FROM campus_events WHERE id = ?').get(Number(res.lastInsertRowid));
  }

  listEvents() {
    return this.db.prepare('SELECT * FROM campus_events ORDER BY event_date ASC').all();
  }

  findEvent(id) {
    return this.db.prepare('SELECT * FROM campus_events WHERE id = ?').get(id) || null;
  }

  createRsvp({ eventId, userId, passCode }) {
    this.db.prepare('INSERT INTO event_rsvps (event_id, user_id, pass_code) VALUES (?, ?, ?)').run(eventId, userId, passCode);
    this.db.prepare('UPDATE campus_events SET rsvp_count = rsvp_count + 1 WHERE id = ?').run(eventId);
    return this.db.prepare('SELECT * FROM event_rsvps WHERE event_id = ? AND user_id = ?').get(eventId, userId);
  }
}
