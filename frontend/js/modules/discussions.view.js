import { renderDataTable, renderStatCards, showToast } from '../core/components.js';
import { createDiscussionsApi } from './discussions.api.js';

const COLUMNS = [{"key":"title","label":"Title"},{"key":"tag","label":"Tag"},{"key":"is_resolved","label":"Resolved"}];

export const discussionsViewModule = {
  id: 'discussions',
  title: 'Campus Forums & Discussions',
  category: 'Learning Platform',

  async render(mountEl, { api }) {
    const client = createDiscussionsApi(api);
    let rows = [];
    try {
      const data = await client.list();
      rows = data['threads'] || [];
    } catch {
      rows = [];
    }

    mountEl.innerHTML = `
      <section class="card">
        <h2>Campus Forums & Discussions</h2>
        <p>Threaded course Q&A forums, replies, instructor endorsements, and topic tagging.</p>
        ${renderStatCards([
          { label: 'Module', value: 'discussions' },
          { label: 'Records Loaded', value: rows.length },
        ])}
      </section>
      <section class="card">
        <h3>Create / Submit Record</h3>
        <form id="discussions-form" class="form-grid">
          <div class="form-field">
            <label for="discussions-authorUserId">Author User ID</label>
            <input id="discussions-authorUserId" name="authorUserId" type="number" placeholder="1" />
          </div>
          <div class="form-field">
            <label for="discussions-title">Thread Title</label>
            <input id="discussions-title" name="title" type="text" placeholder="Question on Homework 2" />
          </div>
          <div class="form-field">
            <label for="discussions-tag">Tag</label>
            <input id="discussions-tag" name="tag" type="text" placeholder="homework" />
          </div>
          <div class="form-field">
            <label for="discussions-body">Body</label>
            <input id="discussions-body" name="body" type="text" placeholder="Can someone clarify problem 3?" />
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

    const form = mountEl.querySelector('#discussions-form');
    form?.addEventListener('submit', async (ev) => {
      ev.preventDefault();
      const payload = Object.fromEntries(new FormData(form).entries());
      await client.create(payload);
      showToast('Campus Forums & Discussions updated');
      await this.render(mountEl, { api });
    });
  },
};
