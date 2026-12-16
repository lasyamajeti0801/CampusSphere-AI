import { CoursesService } from './courses.service.mjs';

export const coursesModule = {
  id: 'courses',
  name: 'Course Catalog & Prerequisites',
  category: 'Academic Core',
  routePrefix: '/api/courses',

  registerRoutes(router, { db }) {
    const service = new CoursesService(db);

    router.get('/api/courses', (ctx) => ({
      courses: service.listCourses({
        departmentId: ctx.query.departmentId ? Number(ctx.query.departmentId) : undefined,
        q: ctx.query.q,
      }),
    }));
    router.post('/api/courses', (ctx) => ({ statusCode: 201, data: { course: service.createCourse(ctx.body) } }));
    router.get('/api/courses/:id/prerequisites', (ctx) => ({ prerequisites: service.listPrerequisites(ctx.params.id) }));
    router.post('/api/courses/:id/prerequisites', (ctx) => ({
      statusCode: 201,
      data: { prerequisites: service.addPrerequisite({ courseId: ctx.params.id, ...ctx.body }) },
    }));
  },
};
