import { DiscussionsService } from './discussions.service.mjs';

export const discussionsModule = {
  id: 'discussions',
  name: 'Campus Forums',
  category: 'Learning Platform',
  routePrefix: '/api/discussions',

  registerRoutes(router, { db }) {
    const service = new DiscussionsService(db);
    router.get('/api/discussions', (ctx) => ({ threads: service.listThreads(ctx.query.courseId) }));
    router.post('/api/discussions', (ctx) => ({ statusCode: 201, data: { thread: service.createThread(ctx.body) } }));
    router.get('/api/discussions/:threadId/replies', (ctx) => ({ replies: service.listReplies(ctx.params.threadId) }));
    router.post('/api/discussions/:threadId/replies', (ctx) => ({
      statusCode: 201,
      data: { reply: service.addReply({ threadId: ctx.params.threadId, ...ctx.body }) },
    }));
    router.post('/api/discussions/replies/:replyId/endorse', (ctx) => ({ reply: service.endorseReply(ctx.params.replyId) }));
  },
};
