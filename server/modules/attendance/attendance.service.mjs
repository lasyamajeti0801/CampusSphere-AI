import { randomBytes } from 'node:crypto';
import { AttendanceRepository } from './attendance.repo.mjs';
import { BadRequestError, NotFoundError, UnauthorizedError } from '../../http/errors.mjs';

export class AttendanceService {
  constructor(db) {
    this.repo = new AttendanceRepository(db);
    this.db = db;
  }

  openSession({ sectionId, sessionDate, topic = '' }) {
    const secId = Number(sectionId);
    if (!secId || !sessionDate) throw new BadRequestError('sectionId and sessionDate are required');
    const sec = this.db.prepare('SELECT id FROM course_sections WHERE id = ?').get(secId);
    if (!sec) throw new NotFoundError('Section not found');
    const checkinCode = randomBytes(3).toString('hex').toUpperCase();
    return this.repo.createSession({ sectionId: secId, sessionDate, checkinCode, topic });
  }

  checkIn({ sessionId, studentUserId, checkinCode, status = 'present' }) {
    const session = this.repo.findSession(Number(sessionId));
    if (!session) throw new NotFoundError('Attendance session not found');
    if (!session.is_open) throw new BadRequestError('Attendance session is closed');
    if (String(checkinCode || '').toUpperCase() !== session.checkin_code) {
      throw new UnauthorizedError('Invalid check-in code');
    }
    return this.repo.recordCheckin({ sessionId: session.id, studentUserId: Number(studentUserId), status });
  }

  getAttendanceRate({ studentUserId, sectionId }) {
    const { totalSessions, attended } = this.repo.getStudentSummary(Number(studentUserId), Number(sectionId));
    const rate = totalSessions === 0 ? 100 : Math.round((attended / totalSessions) * 1000) / 10;
    return {
      totalSessions,
      attended,
      attendanceRate: rate,
      earlyWarning: totalSessions > 0 && rate < 75,
    };
  }

  listSessions(sectionId) {
    return this.repo.listSessions(sectionId ? Number(sectionId) : null);
  }
}
