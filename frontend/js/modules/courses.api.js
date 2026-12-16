export function createCoursesApi(api) {
  return {
    list: (query) => api.get('/api/courses', query),
    create: (payload) => api.post('/api/courses', payload),
  };
}
