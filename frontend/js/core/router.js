export class SpaRouter {
  constructor(mountEl, fallbackRenderer) {
    this.mountEl = mountEl;
    this.fallbackRenderer = fallbackRenderer;
    this.routes = new Map();
  }

  register(slug, renderer) {
    this.routes.set(slug, renderer);
  }

  async navigate(slug) {
    const clean = (slug || 'overview').replace(/^#\/?/, '').split('/')[0] || 'overview';
    const renderer = this.routes.get(clean) || this.fallbackRenderer;
    if (renderer && this.mountEl) {
      await renderer(this.mountEl, clean);
    }
    return clean;
  }
}
