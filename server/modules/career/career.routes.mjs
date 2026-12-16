import { CareerService } from './career.service.mjs';

export const careerModule = {
  id: 'career',
  name: 'Career & Internships',
  category: 'Career & Research',
  routePrefix: '/api/career',

  registerRoutes(router, { db }) {
    const service = new CareerService(db);
    router.get('/api/career/opportunities', () => ({ opportunities: service.listOpportunities() }));
    router.post('/api/career/opportunities', (ctx) => ({ statusCode: 201, data: { opportunity: service.createOpportunity(ctx.body) } }));
    router.post('/api/career/apply', (ctx) => ({ statusCode: 201, data: { application: service.applyWithMatch(ctx.body) } }));
  },
};
