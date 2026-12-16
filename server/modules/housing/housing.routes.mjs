import { HousingService } from './housing.service.mjs';

export const housingModule = {
  id: 'housing',
  name: 'Housing & Dining',
  category: 'Campus Services',
  routePrefix: '/api/housing',

  registerRoutes(router, { db }) {
    const service = new HousingService(db);
    router.get('/api/housing/rooms', () => ({ rooms: service.listRooms() }));
    router.post('/api/housing/rooms', (ctx) => ({ statusCode: 201, data: { room: service.createRoom(ctx.body) } }));
    router.post('/api/housing/assign', (ctx) => ({ statusCode: 201, data: { assignment: service.assignStudent(ctx.body) } }));
    router.post('/api/housing/tickets', (ctx) => ({ statusCode: 201, data: { ticket: service.createTicket(ctx.body) } }));
  },
};
