import { AiTutorService } from './ai-tutor.service.mjs';

export const aiTutorModule = {
  id: 'ai-tutor',
  name: 'AI Study Tutor',
  category: 'AI Intelligence',
  routePrefix: '/api/ai-tutor',

  registerRoutes(router, { db }) {
    const service = new AiTutorService(db);
    router.get('/api/ai-tutor/sessions', (ctx) => ({ sessions: service.listSessions(ctx.query.studentUserId) }));
    router.post('/api/ai-tutor/ask', (ctx) => ({ statusCode: 201, data: { session: service.askTutor(ctx.body) } }));
  },
};
