import { FinanceService } from './finance.service.mjs';

export const financeModule = {
  id: 'finance',
  name: 'Tuition & Financial Aid',
  category: 'Campus Services',
  routePrefix: '/api/finance',

  registerRoutes(router, { db }) {
    const service = new FinanceService(db);
    router.get('/api/finance/ledger', (ctx) => ({ entries: service.listEntries(ctx.query.studentUserId) }));
    router.post('/api/finance/ledger', (ctx) => ({ statusCode: 201, data: { entry: service.postEntry(ctx.body) } }));
    router.get('/api/finance/balance/:studentUserId', (ctx) => service.getBalance(ctx.params.studentUserId));
  },
};
