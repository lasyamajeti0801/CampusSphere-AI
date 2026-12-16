export function createRbacApi(api) {
  return {
    list: (query) => api.get('/api/rbac/permissions', query),
    create: (payload) => api.post('/api/rbac/permissions', payload),
  };
}
