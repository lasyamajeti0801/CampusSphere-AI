export function createAiTutorApi(api) {
  return {
    list: (query) => api.get('/api/ai-tutor/sessions', query),
    create: (payload) => api.post('/api/ai-tutor/ask', payload),
  };
}
