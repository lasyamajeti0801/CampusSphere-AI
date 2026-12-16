import { NotificationsService } from './notifications.service.mjs';

export const notificationsModule = {
  id: 'notifications',
  name: 'Notifications & Digest',
  category: 'Communication',
  routePrefix: '/api/notifications',

  registerRoutes(router, { db }) {
    const service = new NotificationsService(db);
    router.get('/api/notifications', (ctx) => ({ notifications: service.list(ctx.query.userId) }));
    router.post('/api/notifications', (ctx) => ({ statusCode: 201, data: { notification: service.send(ctx.body) } }));
    router.post('/api/notifications/:id/read', (ctx) => ({ notification: service.markRead(ctx.params.id) }));
    router.put('/api/notifications/preferences', (ctx) => ({ preferences: service.setPreferences(ctx.body) }));
  },
};
