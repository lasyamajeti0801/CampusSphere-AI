import { renderDataTable, renderStatCards, showToast } from '../core/components.js';
import { createCalendarApi } from './calendar.api.js';

const COLUMNS = [{"key":"title","label":"Event"},{"key":"event_type","label":"Type"},{"key":"starts_at","label":"Starts"},{"key":"location","label":"Location"}];

export const calendarViewModule = {
  id: 'calendar',
  title: 'Unified Academic Calendar',
  category: 'Campus Life',

  async render(mountEl, { api }) {
    const client = createCalendarApi(api);
    let rows = [];
    try {
      const data = await client.list();
      rows = data['events'] || [];
    } catch {
      rows = [];
    }

    mountEl.innerHTML = `
      <section class="card">
        <h2>Unified Academic Calendar</h2>
        <p>Academic deadlines, personal schedule items, time-overlap conflict checking, and iCalendar export.</p>
        ${renderStatCards([
          { label: 'Module', value: 'calendar' },
          { label: 'Records Loaded', value: rows.length },
        ])}
      </section>
      <section class="card">
        <h3>Create / Submit Record</h3>
        <form id="calendar-form" class="form-grid">
          <div class="form-field">
            <label for="calendar-title">Event Title</label>
            <input id="calendar-title" name="title" type="text" placeholder="Finals Week" />
          </div>
          <div class="form-field">
            <label for="calendar-eventType">Type</label>
            <input id="calendar-eventType" name="eventType" type="text" placeholder="exam" />
          </div>
          <div class="form-field">
            <label for="calendar-startsAt">Starts At (ISO)</label>
            <input id="calendar-startsAt" name="startsAt" type="text" placeholder="2026-12-10T09:00:00Z" />
          </div>
          <div class="form-field">
            <label for="calendar-endsAt">Ends At (ISO)</label>
            <input id="calendar-endsAt" name="endsAt" type="text" placeholder="2026-12-10T11:00:00Z" />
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

    const form = mountEl.querySelector('#calendar-form');
    form?.addEventListener('submit', async (ev) => {
      ev.preventDefault();
      const payload = Object.fromEntries(new FormData(form).entries());
      await client.create(payload);
      showToast('Unified Academic Calendar updated');
      await this.render(mountEl, { api });
    });
  },
};
