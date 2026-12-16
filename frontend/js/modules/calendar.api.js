export function createCalendarApi(api) {
  return {
    list: (query) => api.get('/api/calendar', query),
    create: (payload) => api.post('/api/calendar', payload),
  };
}
