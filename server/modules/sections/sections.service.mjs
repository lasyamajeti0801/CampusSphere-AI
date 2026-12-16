import { SectionsRepository } from './sections.repo.mjs';
import { BadRequestError, ConflictError, NotFoundError } from '../../http/errors.mjs';

function daysOverlap(a, b) {
  const setA = new Set(String(a).toUpperCase().split(''));
  return String(b).toUpperCase().split('').some((d) => setA.has(d));
}

export class SectionsService {
  constructor(db) {
    this.repo = new SectionsRepository(db);
    this.db = db;
  }

  createTerm(payload) {
    if (!payload.code || !payload.name || !payload.startDate || !payload.endDate) {
      throw new BadRequestError('code, name, startDate, and endDate are required');
    }
    return this.repo.createTerm(payload);
  }

  listTerms() {
    return this.repo.listTerms();
  }

  createSection(payload) {
    const termId = Number(payload.termId);
    const courseId = Number(payload.courseId);
    const startMinute = Number(payload.startMinute);
    const endMinute = Number(payload.endMinute);
    if (!termId || !courseId || !payload.sectionCode || !payload.room || !payload.daysPattern) {
      throw new BadRequestError('termId, courseId, sectionCode, room, and daysPattern are required');
    }
    if (!(endMinute > startMinute)) {
      throw new BadRequestError('endMinute must be greater than startMinute');
    }
    if (!this.db.prepare('SELECT id FROM academic_terms WHERE id = ?').get(termId)) {
      throw new NotFoundError('Term not found');
    }
    if (!this.db.prepare('SELECT id FROM courses WHERE id = ?').get(courseId)) {
      throw new NotFoundError('Course not found');
    }

    const roomSections = this.repo.findRoomSections(termId, payload.room);
    for (const existing of roomSections) {
      if (daysOverlap(existing.days_pattern, payload.daysPattern) && startMinute < existing.end_minute && endMinute > existing.start_minute) {
        throw new ConflictError(`Room ${payload.room} already booked during overlapping schedule`);
      }
    }

    return this.repo.createSection({
      termId,
      courseId,
      sectionCode: payload.sectionCode,
      instructorUserId: payload.instructorUserId ? Number(payload.instructorUserId) : null,
      room: payload.room,
      daysPattern: payload.daysPattern.toUpperCase(),
      startMinute,
      endMinute,
      capacity: Number(payload.capacity ?? 30),
    });
  }

  listSections(filters) {
    return this.repo.listSections(filters);
  }
}
