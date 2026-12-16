import { ResearchService } from './research.service.mjs';

export const researchModule = {
  id: 'research',
  name: 'Research Labs & Grants',
  category: 'Career & Research',
  routePrefix: '/api/research',

  registerRoutes(router, { db }) {
    const service = new ResearchService(db);
    router.get('/api/research/labs', () => ({ labs: service.listLabs() }));
    router.post('/api/research/labs', (ctx) => ({ statusCode: 201, data: { lab: service.createLab(ctx.body) } }));
    router.post('/api/research/milestones', (ctx) => ({ statusCode: 201, data: { milestone: service.addMilestone(ctx.body) } }));
  },
};
