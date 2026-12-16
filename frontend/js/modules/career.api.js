export function createCareerApi(api) {
  return {
    list: (query) => api.get('/api/career/opportunities', query),
    create: (payload) => api.post('/api/career/opportunities', payload),
  };
}
