import { EventsService } from './events.service.mjs';

export const eventsModule = {
  id: 'events',
  name: 'Campus Events & Clubs',
  category: 'Campus Life',
  routePrefix: '/api/events',

  registerRoutes(router, { db }) {
    const service = new EventsService(db);
    router.get('/api/events', () => ({ events: service.listEvents() }));
    router.post('/api/events', (ctx) => ({ statusCode: 201, data: { event: service.createEvent(ctx.body) } }));
    router.post('/api/events/clubs', (ctx) => ({ statusCode: 201, data: { club: service.createClub(ctx.body) } }));
    router.post('/api/events/rsvp', (ctx) => ({ statusCode: 201, data: { rsvp: service.rsvp(ctx.body) } }));
  },
};
