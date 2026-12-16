export function createNotificationsApi(api) {
  return {
    list: (query) => api.get('/api/notifications', query),
    create: (payload) => api.post('/api/notifications', payload),
  };
}
