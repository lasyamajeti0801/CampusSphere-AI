import { AttendanceService } from './attendance.service.mjs';

export const attendanceModule = {
  id: 'attendance',
  name: 'Smart Attendance',
  category: 'Academic Operations',
  routePrefix: '/api/attendance',

  registerRoutes(router, { db }) {
    const service = new AttendanceService(db);

    router.get('/api/attendance/sessions', (ctx) => ({ sessions: service.listSessions(ctx.query.sectionId) }));
    router.post('/api/attendance/sessions', (ctx) => ({ statusCode: 201, data: { session: service.openSession(ctx.body) } }));
    router.post('/api/attendance/checkin', (ctx) => ({ statusCode: 201, data: { record: service.checkIn(ctx.body) } }));
    router.get('/api/attendance/rate', (ctx) => service.getAttendanceRate({ studentUserId: ctx.query.studentUserId, sectionId: ctx.query.sectionId }));
  },
};
