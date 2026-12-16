import { EnrollmentService } from './enrollment.service.mjs';

export const enrollmentModule = {
  id: 'enrollment',
  name: 'Registration & Waitlist',
  category: 'Academic Core',
  routePrefix: '/api/enrollment',

  registerRoutes(router, { db }) {
    const service = new EnrollmentService(db);

    router.get('/api/enrollment', (ctx) => ({
      enrollments: ctx.query.studentUserId
        ? service.listStudentEnrollments(ctx.query.studentUserId)
        : service.listAll(),
    }));
    router.post('/api/enrollment/register', (ctx) => ({ statusCode: 201, data: { enrollment: service.enroll(ctx.body) } }));
    router.post('/api/enrollment/drop', (ctx) => service.drop(ctx.body));
  },
};
