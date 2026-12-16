export function createAuthApi(api) {
  return {
    register: (payload) => api.post('/api/auth/register', payload),
    login: (payload) => api.post('/api/auth/login', payload),
    refresh: (refreshToken) => api.post('/api/auth/refresh', { refreshToken }),
    logout: (refreshToken) => api.post('/api/auth/logout', { refreshToken }),
    me: () => api.get('/api/auth/me'),
    listUsers: (query) => api.get('/api/auth/users', query),
  };
}
