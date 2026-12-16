export function createLmsContentApi(api) {
  return {
    list: (query) => api.get('/api/lms-content', query),
    create: (payload) => api.post('/api/lms-content', payload),
  };
}
