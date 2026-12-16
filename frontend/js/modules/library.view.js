import { renderDataTable, renderStatCards, showToast } from '../core/components.js';
import { createLibraryApi } from './library.api.js';

const COLUMNS = [{"key":"isbn_or_code","label":"ISBN"},{"key":"title","label":"Title"},{"key":"author","label":"Author"},{"key":"copies_available","label":"Available"}];

export const libraryViewModule = {
  id: 'library',
  title: 'Digital Library & Reservations',
  category: 'Campus Services',

  async render(mountEl, { api }) {
    const client = createLibraryApi(api);
    let rows = [];
    try {
      const data = await client.list();
      rows = data['items'] || [];
    } catch {
      rows = [];
    }

    mountEl.innerHTML = `
      <section class="card">
        <h2>Digital Library & Reservations</h2>
        <p>Library catalog search, resource checkout/return tracking, and study room reservations.</p>
        ${renderStatCards([
          { label: 'Module', value: 'library' },
          { label: 'Records Loaded', value: rows.length },
        ])}
      </section>
      <section class="card">
        <h3>Create / Submit Record</h3>
        <form id="library-form" class="form-grid">
          <div class="form-field">
            <label for="library-isbnOrCode">ISBN / Code</label>
            <input id="library-isbnOrCode" name="isbnOrCode" type="text" placeholder="978-0262033848" />
          </div>
          <div class="form-field">
            <label for="library-title">Book Title</label>
            <input id="library-title" name="title" type="text" placeholder="Introduction to Algorithms" />
          </div>
          <div class="form-field">
            <label for="library-author">Author</label>
            <input id="library-author" name="author" type="text" placeholder="Cormen et al." />
          </div>
          <div class="form-field">
            <label for="library-copies">Copies</label>
            <input id="library-copies" name="copies" type="number" placeholder="3" />
          </div>
          <div class="form-field" style="align-self:end">
            <button type="submit" class="btn btn-primary">Submit</button>
          </div>
        </form>
      </section>
      <section class="card">
        <h3>Records</h3>
        ${renderDataTable(COLUMNS, rows)}
      </section>
    `;

    const form = mountEl.querySelector('#library-form');
    form?.addEventListener('submit', async (ev) => {
      ev.preventDefault();
      const payload = Object.fromEntries(new FormData(form).entries());
      await client.create(payload);
      showToast('Digital Library & Reservations updated');
      await this.render(mountEl, { api });
    });
  },
};
