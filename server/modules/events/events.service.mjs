import { randomBytes } from 'node:crypto';
import { EventsRepository } from './events.repo.mjs';
import { withTransaction } from '../../db/connection.mjs';
import { BadRequestError, ConflictError, NotFoundError } from '../../http/errors.mjs';

export class EventsService {
  constructor(db) {
    this.repo = new EventsRepository(db);
    this.db = db;
  }

  createClub(payload) {
    if (!payload.name) throw new BadRequestError('Club name is required');
    return this.repo.createClub(payload);
  }

  createEvent(payload) {
    if (!payload.title || !payload.location || !payload.eventDate) {
      throw new BadRequestError('title, location, and eventDate are required');
    }
    return this.repo.createEvent({
      clubId: payload.clubId ? Number(payload.clubId) : null,
      title: payload.title.trim(),
      location: payload.location.trim(),
      eventDate: payload.eventDate,
      capacity: Number(payload.capacity ?? 100),
    });
  }

  listEvents() {
    return this.repo.listEvents();
  }

  rsvp({ eventId, userId }) {
    const eId = Number(eventId);
    const uId = Number(userId);
    if (!eId || !uId) throw new BadRequestError('eventId and userId are required');
    return withTransaction(this.db, () => {
      const ev = this.repo.findEvent(eId);
      if (!ev) throw new NotFoundError('Event not found');
      if (ev.rsvp_count >= ev.capacity) throw new ConflictError('Event capacity reached');
      const existing = this.db.prepare('SELECT id FROM event_rsvps WHERE event_id = ? AND user_id = ?').get(eId, uId);
      if (existing) throw new ConflictError('Already RSVPed to this event');
      const passCode = randomBytes(3).toString('hex').toUpperCase();
      return this.repo.createRsvp({ eventId: eId, userId: uId, passCode });
    });
  }
}
