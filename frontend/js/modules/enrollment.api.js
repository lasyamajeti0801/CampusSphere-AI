export function createEnrollmentApi(api) {
  return {
    list: (query) => api.get('/api/enrollment', query),
    create: (payload) => api.post('/api/enrollment/register', payload),
  };
}
