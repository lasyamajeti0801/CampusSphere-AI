export function createAttendanceApi(api) {
  return {
    list: (query) => api.get('/api/attendance/sessions', query),
    create: (payload) => api.post('/api/attendance/sessions', payload),
  };
}
