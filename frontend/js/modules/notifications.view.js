import { renderDataTable, renderStatCards, showToast } from '../core/components.js';
import { createNotificationsApi } from './notifications.api.js';

const COLUMNS = [{"key":"priority","label":"Priority"},{"key":"title","label":"Title"},{"key":"message","label":"Message"},{"key":"is_read","label":"Read"}];

export const notificationsViewModule = {
  id: 'notifications',
  title: 'Notification Center & Digest',
  category: 'Communication',

  async render(mountEl, { api }) {
    const client = createNotificationsApi(api);
    let rows = [];
    try {
      const data = await client.list();
      rows = data['notifications'] || [];
    } catch {
      rows = [];
    }

    mountEl.innerHTML = `
      <section class="card">
        <h2>Notification Center & Digest</h2>
        <p>User notification preferences, priority alerts queue, and unread digest summaries.</p>
        ${renderStatCards([
          { label: 'Module', value: 'notifications' },
          { label: 'Records Loaded', value: rows.length },
        ])}
      </section>
      <section class="card">
        <h3>Create / Submit Record</h3>
        <form id="notifications-form" class="form-grid">
          <div class="form-field">
            <label for="notifications-userId">User ID</label>
            <input id="notifications-userId" name="userId" type="number" placeholder="1" />
          </div>
          <div class="form-field">
            <label for="notifications-priority">Priority</label>
            <input id="notifications-priority" name="priority" type="text" placeholder="normal" />
          </div>
          <div class="form-field">
            <label for="notifications-title">Title</label>
            <input id="notifications-title" name="title" type="text" placeholder="Deadline Reminder" />
          </div>
          <div class="form-field">
            <label for="notifications-message">Message</label>
            <input id="notifications-message" name="message" type="text" placeholder="Assignment due tomorrow" />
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

    const form = mountEl.querySelector('#notifications-form');
    form?.addEventListener('submit', async (ev) => {
      ev.preventDefault();
      const payload = Object.fromEntries(new FormData(form).entries());
      await client.create(payload);
      showToast('Notification Center & Digest updated');
      await this.render(mountEl, { api });
    });
  },
};
