export function createResearchApi(api) {
  return {
    list: (query) => api.get('/api/research/labs', query),
    create: (payload) => api.post('/api/research/labs', payload),
  };
}
