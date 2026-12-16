export function createEventsApi(api) {
  return {
    list: (query) => api.get('/api/events', query),
    create: (payload) => api.post('/api/events', payload),
  };
}
