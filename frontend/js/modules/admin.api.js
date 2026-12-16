export function createAdminApi(api) {
  return {
    list: (query) => api.get('/api/admin/audits', query),
    create: (payload) => api.post('/api/admin/audits', payload),
  };
}
