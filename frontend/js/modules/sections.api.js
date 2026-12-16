export function createSectionsApi(api) {
  return {
    list: (query) => api.get('/api/sections', query),
    create: (payload) => api.post('/api/sections', payload),
  };
}
