export function createAiAdvisorApi(api) {
  return {
    list: (query) => api.get('/api/ai-advisor/plans', query),
    create: (payload) => api.post('/api/ai-advisor/recommend', payload),
  };
}
