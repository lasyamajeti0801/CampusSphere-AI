import { AuthService } from './auth.service.mjs';

export const authModule = {
  id: 'auth',
  name: 'Authentication & Identity',
  category: 'Identity & Security',
  routePrefix: '/api/auth',

  registerRoutes(router, { db, config }) {
    const service = new AuthService(db, config);

    router.post('/api/auth/register', (ctx) => ({
      statusCode: 201,
      data: service.register(ctx.body),
    }));

    router.post('/api/auth/login', (ctx) =>
      service.login({
        ...ctx.body,
        userAgent: ctx.req.headers['user-agent'] || null,
        ipAddress: ctx.req.socket?.remoteAddress || null,
      }),
    );

    router.post('/api/auth/refresh', (ctx) => service.refresh(ctx.body));

    router.post('/api/auth/logout', (ctx) => service.logout(ctx.body));

    router.get(
      '/api/auth/me',
      (ctx) => ({ user: service.getProfile(ctx.user.sub) }),
      { auth: true },
    );

    router.get(
      '/api/auth/users',
      (ctx) => ({
        users: service.listUsers({
          role: ctx.query.role,
          limit: ctx.query.limit ? Number(ctx.query.limit) : 50,
          offset: ctx.query.offset ? Number(ctx.query.offset) : 0,
        }),
      }),
      { auth: true },
    );
  },
};
