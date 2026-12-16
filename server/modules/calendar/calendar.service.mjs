import { CalendarRepository } from './calendar.repo.mjs';
import { BadRequestError } from '../../http/errors.mjs';

export class CalendarService {
  constructor(db) {
    this.repo = new CalendarRepository(db);
  }

  createEvent({ userId = null, title, eventType = 'personal', startsAt, endsAt, location = '' }) {
    if (!title || !startsAt || !endsAt) throw new BadRequestError('title, startsAt, and endsAt are required');
    if (Date.parse(endsAt) <= Date.parse(startsAt)) {
      throw new BadRequestError('endsAt must be after startsAt');
    }
    return this.repo.createEvent({
      userId: userId ? Number(userId) : null,
      title: title.trim(),
      eventType,
      startsAt,
      endsAt,
      location,
    });
  }

  listEvents(userId) {
    return this.repo.listEvents(userId ? Number(userId) : null);
  }

  exportIcal(userId) {
    const events = this.listEvents(userId);
    const lines = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//CampusSphere AI//Calendar//EN'];
    for (const ev of events) {
      lines.push('BEGIN:VEVENT', `UID:cs-${ev.id}@campussphere.ai`, `SUMMARY:${ev.title}`, `LOCATION:${ev.location}`, 'END:VEVENT');
    }
    lines.push('END:VCALENDAR');
    return lines.join('\r\n');
  }
}
