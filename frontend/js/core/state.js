export class AppState {
  constructor(initial = {}) {
    this.state = {
      token: null,
      user: null,
      theme: 'dark',
      activeModule: 'overview',
      ...initial,
    };
    this.listeners = new Set();
  }

  get(key) {
    return key ? this.state[key] : { ...this.state };
  }

  set(patch) {
    this.state = { ...this.state, ...patch };
    for (const fn of this.listeners) {
      fn(this.state);
    }
  }

  subscribe(fn) {
    this.listeners.add(fn);
    return () => this.listeners.delete(fn);
  }
}

export const appState = new AppState();
