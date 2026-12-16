import { MessagingService } from './messaging.service.mjs';

export const messagingModule = {
  id: 'messaging',
  name: 'Campus Messaging',
  category: 'Communication',
  routePrefix: '/api/messaging',

  registerRoutes(router, { db }) {
    const service = new MessagingService(db);
    router.get('/api/messaging', (ctx) => ({ messages: service.listInbox(ctx.query.userId) }));
    router.post('/api/messaging', (ctx) => ({ statusCode: 201, data: { message: service.sendMessage(ctx.body) } }));
    router.post('/api/messaging/:id/read', (ctx) => ({ message: service.markRead(ctx.params.id) }));
  },
};
