export function createDiscussionsApi(api) {
  return {
    list: (query) => api.get('/api/discussions', query),
    create: (payload) => api.post('/api/discussions', payload),
  };
}
