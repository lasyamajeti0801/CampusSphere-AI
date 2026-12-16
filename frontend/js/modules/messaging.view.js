import { renderDataTable, renderStatCards, showToast } from '../core/components.js';
import { createMessagingApi } from './messaging.api.js';

const COLUMNS = [{"key":"channel_type","label":"Type"},{"key":"subject","label":"Subject"},{"key":"body","label":"Body"}];

export const messagingViewModule = {
  id: 'messaging',
  title: 'Campus Messaging & Broadcasts',
  category: 'Communication',

  async render(mountEl, { api }) {
    const client = createMessagingApi(api);
    let rows = [];
    try {
      const data = await client.list();
      rows = data['messages'] || [];
    } catch {
      rows = [];
    }

    mountEl.innerHTML = `
      <section class="card">
        <h2>Campus Messaging & Broadcasts</h2>
        <p>Direct campus messages, course-wide announcements, and read receipt tracking.</p>
        ${renderStatCards([
          { label: 'Module', value: 'messaging' },
          { label: 'Records Loaded', value: rows.length },
        ])}
      </section>
      <section class="card">
        <h3>Create / Submit Record</h3>
        <form id="messaging-form" class="form-grid">
          <div class="form-field">
            <label for="messaging-senderUserId">Sender User ID</label>
            <input id="messaging-senderUserId" name="senderUserId" type="number" placeholder="1" />
          </div>
          <div class="form-field">
            <label for="messaging-channelType">Channel</label>
            <input id="messaging-channelType" name="channelType" type="text" placeholder="announcement" />
          </div>
          <div class="form-field">
            <label for="messaging-subject">Subject</label>
            <input id="messaging-subject" name="subject" type="text" placeholder="Campus Update" />
          </div>
          <div class="form-field">
            <label for="messaging-body">Message Body</label>
            <input id="messaging-body" name="body" type="text" placeholder="Library extended hours this week." />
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

    const form = mountEl.querySelector('#messaging-form');
    form?.addEventListener('submit', async (ev) => {
      ev.preventDefault();
      const payload = Object.fromEntries(new FormData(form).entries());
      await client.create(payload);
      showToast('Campus Messaging & Broadcasts updated');
      await this.render(mountEl, { api });
    });
  },
};
