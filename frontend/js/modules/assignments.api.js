export function createAssignmentsApi(api) {
  return {
    list: (query) => api.get('/api/assignments', query),
    create: (payload) => api.post('/api/assignments', payload),
  };
}
