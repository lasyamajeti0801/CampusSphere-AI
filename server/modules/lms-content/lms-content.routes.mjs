import { LmsContentService } from './lms-content.service.mjs';

export const lmsContentModule = {
  id: 'lms-content',
  name: 'Learning Materials (LMS)',
  category: 'Learning Platform',
  routePrefix: '/api/lms-content',

  registerRoutes(router, { db }) {
    const service = new LmsContentService(db);
    router.get('/api/lms-content', (ctx) => ({ materials: service.listMaterials(ctx.query.courseId) }));
    router.post('/api/lms-content', (ctx) => ({ statusCode: 201, data: { material: service.createMaterial(ctx.body) } }));
    router.post('/api/lms-content/complete', (ctx) => ({ statusCode: 201, data: { progress: service.markCompleted(ctx.body) } }));
    router.get('/api/lms-content/progress', (ctx) => service.getCourseProgress({ courseId: ctx.query.courseId, studentUserId: ctx.query.studentUserId }));
  },
};
