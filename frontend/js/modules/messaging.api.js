export function createMessagingApi(api) {
  return {
    list: (query) => api.get('/api/messaging', query),
    create: (payload) => api.post('/api/messaging', payload),
  };
}
