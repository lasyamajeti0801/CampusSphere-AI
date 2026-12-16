export function createFinanceApi(api) {
  return {
    list: (query) => api.get('/api/finance/ledger', query),
    create: (payload) => api.post('/api/finance/ledger', payload),
  };
}
