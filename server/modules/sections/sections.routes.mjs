import { SectionsService } from './sections.service.mjs';

export const sectionsModule = {
  id: 'sections',
  name: 'Term Scheduling & Sections',
  category: 'Academic Core',
  routePrefix: '/api/sections',

  registerRoutes(router, { db }) {
    const service = new SectionsService(db);

    router.get('/api/sections/terms', () => ({ terms: service.listTerms() }));
    router.post('/api/sections/terms', (ctx) => ({ statusCode: 201, data: { term: service.createTerm(ctx.body) } }));
    router.get('/api/sections', (ctx) => ({
      sections: service.listSections({
        termId: ctx.query.termId ? Number(ctx.query.termId) : undefined,
        courseId: ctx.query.courseId ? Number(ctx.query.courseId) : undefined,
      }),
    }));
    router.post('/api/sections', (ctx) => ({ statusCode: 201, data: { section: service.createSection(ctx.body) } }));
  },
};
