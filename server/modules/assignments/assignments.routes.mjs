import { AssignmentsService } from './assignments.service.mjs';

export const assignmentsModule = {
  id: 'assignments',
  name: 'Assignments & Rubrics',
  category: 'Academic Operations',
  routePrefix: '/api/assignments',

  registerRoutes(router, { db }) {
    const service = new AssignmentsService(db);

    router.get('/api/assignments', (ctx) => ({ assignments: service.listAssignments(ctx.query.sectionId) }));
    router.post('/api/assignments', (ctx) => ({ statusCode: 201, data: { assignment: service.createAssignment(ctx.body) } }));
    router.post('/api/assignments/submit', (ctx) => ({ statusCode: 201, data: { submission: service.submitWork(ctx.body) } }));
    router.post('/api/assignments/grade', (ctx) => ({ submission: service.gradeSubmission(ctx.body) }));
  },
};
