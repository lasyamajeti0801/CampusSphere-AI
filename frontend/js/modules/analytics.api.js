export function createAnalyticsApi(api) {
  return {
    list: (query) => api.get('/api/analytics/overview', query),
    create: (payload) => api.post('/api/analytics/retention', payload),
  };
}
