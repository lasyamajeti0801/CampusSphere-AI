import { RbacService } from './rbac.service.mjs';

export const rbacModule = {
  id: 'rbac',
  name: 'Access Control (RBAC)',
  category: 'Identity & Security',
  routePrefix: '/api/rbac',

  registerRoutes(router, { db }) {
    const service = new RbacService(db);

    router.get('/api/rbac/permissions', () => ({ permissions: service.listPermissions() }));
    router.post('/api/rbac/permissions', (ctx) => ({ statusCode: 201, data: { permission: service.definePermission(ctx.body) } }));
    router.get('/api/rbac/roles', (ctx) => ({ bindings: service.listRolePermissions(ctx.query.role) }));
    router.post('/api/rbac/roles', (ctx) => ({ statusCode: 201, data: { binding: service.assignRolePermission(ctx.body) } }));
    router.post('/api/rbac/overrides', (ctx) => ({ statusCode: 201, data: { override: service.setUserOverride(ctx.body) } }));
    router.post('/api/rbac/evaluate', (ctx) => service.evaluateAccess(ctx.body));
  },
};
