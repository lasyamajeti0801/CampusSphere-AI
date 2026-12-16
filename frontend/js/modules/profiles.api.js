export function createProfilesApi(api) {
  return {
    list: (query) => api.get('/api/profiles', query),
    create: (payload) => api.post('/api/profiles', payload),
  };
}
