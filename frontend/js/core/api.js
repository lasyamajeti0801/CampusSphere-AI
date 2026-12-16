export class ApiClient {
  constructor(baseUrl = '', getToken = () => null) {
    this.baseUrl = baseUrl;
    this.getToken = getToken;
  }

  async request(method, path, body = null, query = null) {
    let url = `${this.baseUrl}${path}`;
    if (query && typeof query === 'object') {
      const params = new URLSearchParams();
      for (const [key, val] of Object.entries(query)) {
        if (val !== undefined && val !== null && val !== '') {
          params.set(key, String(val));
        }
      }
      const qs = params.toString();
      if (qs) url += `?${qs}`;
    }

    const headers = { 'Content-Type': 'application/json' };
    const token = this.getToken();
    if (token) {
      headers.Authorization = `Bearer ${token}`;
    }

    const response = await fetch(url, {
      method,
      headers,
      body: body !== null ? JSON.stringify(body) : undefined,
    });

    if (response.status === 204) return null;
    const payload = await response.json().catch(() => ({}));
    if (!response.ok) {
      const message = payload?.error?.message || `HTTP ${response.status}`;
      const error = new Error(message);
      error.status = response.status;
      error.code = payload?.error?.code || 'API_ERROR';
      throw error;
    }
    return payload;
  }

  get(path, query) {
    return this.request('GET', path, null, query);
  }

  post(path, body) {
    return this.request('POST', path, body);
  }

  patch(path, body) {
    return this.request('PATCH', path, body);
  }

  put(path, body) {
    return this.request('PUT', path, body);
  }

  delete(path) {
    return this.request('DELETE', path);
  }
}
