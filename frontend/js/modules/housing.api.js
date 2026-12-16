export function createHousingApi(api) {
  return {
    list: (query) => api.get('/api/housing/rooms', query),
    create: (payload) => api.post('/api/housing/rooms', payload),
  };
}
