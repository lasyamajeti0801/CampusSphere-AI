import { renderDataTable, renderStatCards, showToast } from '../core/components.js';
import { createEventsApi } from './events.api.js';

const COLUMNS = [{"key":"title","label":"Title"},{"key":"location","label":"Location"},{"key":"event_date","label":"Date"},{"key":"rsvp_count","label":"RSVPs"}];

export const eventsViewModule = {
  id: 'events',
  title: 'Campus Events & Clubs',
  category: 'Campus Life',

  async render(mountEl, { api }) {
    const client = createEventsApi(api);
    let rows = [];
    try {
      const data = await client.list();
      rows = data['events'] || [];
    } catch {
      rows = [];
    }

    mountEl.innerHTML = `
      <section class="card">
        <h2>Campus Events & Clubs</h2>
        <p>Student clubs, membership management, event RSVPs with capacity enforcement, and check-in passes.</p>
        ${renderStatCards([
          { label: 'Module', value: 'events' },
          { label: 'Records Loaded', value: rows.length },
        ])}
      </section>
      <section class="card">
        <h3>Create / Submit Record</h3>
        <form id="events-form" class="form-grid">
          <div class="form-field">
            <label for="events-title">Event Title</label>
            <input id="events-title" name="title" type="text" placeholder="AI Demo Day" />
          </div>
          <div class="form-field">
            <label for="events-location">Location</label>
            <input id="events-location" name="location" type="text" placeholder="Innovation Hub" />
          </div>
          <div class="form-field">
            <label for="events-eventDate">Date</label>
            <input id="events-eventDate" name="eventDate" type="text" placeholder="2026-11-20" />
          </div>
          <div class="form-field">
            <label for="events-capacity">Capacity</label>
            <input id="events-capacity" name="capacity" type="number" placeholder="100" />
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

    const form = mountEl.querySelector('#events-form');
    form?.addEventListener('submit', async (ev) => {
      ev.preventDefault();
      const payload = Object.fromEntries(new FormData(form).entries());
      await client.create(payload);
      showToast('Campus Events & Clubs updated');
      await this.render(mountEl, { api });
    });
  },
};
