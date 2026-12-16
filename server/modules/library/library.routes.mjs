import { LibraryService } from './library.service.mjs';

export const libraryModule = {
  id: 'library',
  name: 'Digital Library',
  category: 'Campus Services',
  routePrefix: '/api/library',

  registerRoutes(router, { db }) {
    const service = new LibraryService(db);
    router.get('/api/library', (ctx) => ({ items: service.listItems(ctx.query.q) }));
    router.post('/api/library', (ctx) => ({ statusCode: 201, data: { item: service.addItem(ctx.body) } }));
    router.post('/api/library/checkout', (ctx) => ({ statusCode: 201, data: { loan: service.checkout(ctx.body) } }));
    router.post('/api/library/rooms', (ctx) => ({ statusCode: 201, data: { booking: service.bookRoom(ctx.body) } }));
  },
};
