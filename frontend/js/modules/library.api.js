export function createLibraryApi(api) {
  return {
    list: (query) => api.get('/api/library', query),
    create: (payload) => api.post('/api/library', payload),
  };
}
