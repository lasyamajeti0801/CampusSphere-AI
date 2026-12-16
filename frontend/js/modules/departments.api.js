export function createDepartmentsApi(api) {
  return {
    list: (query) => api.get('/api/departments', query),
    create: (payload) => api.post('/api/departments', payload),
  };
}
