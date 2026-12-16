export function createGradebookApi(api) {
  return {
    list: (query) => api.get('/api/gradebook', query),
    create: (payload) => api.post('/api/gradebook/publish', payload),
  };
}
