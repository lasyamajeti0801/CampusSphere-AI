import { GradebookService } from './gradebook.service.mjs';

export const gradebookModule = {
  id: 'gradebook',
  name: 'Gradebook & GPA',
  category: 'Academic Operations',
  routePrefix: '/api/gradebook',

  registerRoutes(router, { db }) {
    const service = new GradebookService(db);
    router.get('/api/gradebook', () => ({ grades: service.listAll() }));
    router.post('/api/gradebook/publish', (ctx) => ({ statusCode: 201, data: { grade: service.publishGrade(ctx.body) } }));
    router.get('/api/gradebook/transcript/:studentUserId', (ctx) => service.getTranscript(ctx.params.studentUserId));
  },
};
