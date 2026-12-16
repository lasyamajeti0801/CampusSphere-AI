import { AnalyticsService } from './analytics.service.mjs';

export const analyticsModule = {
  id: 'analytics',
  name: 'Institutional Analytics',
  category: 'AI Intelligence',
  routePrefix: '/api/analytics',

  registerRoutes(router, { db }) {
    const service = new AnalyticsService(db);
    router.get('/api/analytics/overview', () => service.getOverview());
    router.post('/api/analytics/retention', (ctx) => ({ statusCode: 201, data: { assessment: service.assessRetentionRisk(ctx.body) } }));
  },
};
