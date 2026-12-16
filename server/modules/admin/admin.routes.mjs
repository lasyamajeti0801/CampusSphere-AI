import { AdminService } from './admin.service.mjs';

export const adminModule = {
  id: 'admin',
  name: 'Admin & AI Governance',
  category: 'Governance & Admin',
  routePrefix: '/api/admin',

  registerRoutes(router, { db }) {
    const service = new AdminService(db);
    router.get('/api/admin/audits', (ctx) => ({ audits: service.listAudits(ctx.query.limit) }));
    router.post('/api/admin/audits', (ctx) => ({ statusCode: 201, data: { audit: service.recordAudit(ctx.body) } }));
    router.get('/api/admin/flags', () => ({ flags: service.listFeatureFlags() }));
    router.put('/api/admin/flags', (ctx) => ({ flag: service.setFeatureFlag(ctx.body) }));
  },
};
