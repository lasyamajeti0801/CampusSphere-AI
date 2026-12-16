import { CalendarService } from './calendar.service.mjs';

export const calendarModule = {
  id: 'calendar',
  name: 'Academic Calendar',
  category: 'Campus Life',
  routePrefix: '/api/calendar',

  registerRoutes(router, { db }) {
    const service = new CalendarService(db);
    router.get('/api/calendar', (ctx) => ({ events: service.listEvents(ctx.query.userId) }));
    router.post('/api/calendar', (ctx) => ({ statusCode: 201, data: { event: service.createEvent(ctx.body) } }));
    router.get('/api/calendar/ical', (ctx) => ({ ical: service.exportIcal(ctx.query.userId) }));
  },
};
