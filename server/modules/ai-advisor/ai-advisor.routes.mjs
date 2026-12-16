import { AiAdvisorService } from './ai-advisor.service.mjs';

export const aiAdvisorModule = {
  id: 'ai-advisor',
  name: 'AI Academic Advisor',
  category: 'AI Intelligence',
  routePrefix: '/api/ai-advisor',

  registerRoutes(router, { db }) {
    const service = new AiAdvisorService(db);
    router.get('/api/ai-advisor/plans', (ctx) => ({ plans: service.listPlans(ctx.query.studentUserId) }));
    router.post('/api/ai-advisor/recommend', (ctx) => ({ statusCode: 201, data: { plan: service.generatePlan(ctx.body) } }));
  },
};
