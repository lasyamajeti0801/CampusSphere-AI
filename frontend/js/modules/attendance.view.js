import { renderDataTable, renderStatCards, showToast } from '../core/components.js';
import { createAttendanceApi } from './attendance.api.js';

const COLUMNS = [{"key":"section_id","label":"Section"},{"key":"session_date","label":"Date"},{"key":"checkin_code","label":"Check-In PIN"},{"key":"topic","label":"Topic"}];

export const attendanceViewModule = {
  id: 'attendance',
  title: 'Smart Attendance Tracking',
  category: 'Academic Operations',

  async render(mountEl, { api }) {
    const client = createAttendanceApi(api);
    let rows = [];
    try {
      const data = await client.list();
      rows = data['sessions'] || [];
    } catch {
      rows = [];
    }

    mountEl.innerHTML = `
      <section class="card">
        <h2>Smart Attendance Tracking</h2>
        <p>Session check-in codes, student attendance logs, attendance rate computation, and absence alerts.</p>
        ${renderStatCards([
          { label: 'Module', value: 'attendance' },
          { label: 'Records Loaded', value: rows.length },
        ])}
      </section>
      <section class="card">
        <h3>Create / Submit Record</h3>
        <form id="attendance-form" class="form-grid">
          <div class="form-field">
            <label for="attendance-sectionId">Section ID</label>
            <input id="attendance-sectionId" name="sectionId" type="number" placeholder="1" />
          </div>
          <div class="form-field">
            <label for="attendance-sessionDate">Session Date</label>
            <input id="attendance-sessionDate" name="sessionDate" type="text" placeholder="2026-09-15" />
          </div>
          <div class="form-field">
            <label for="attendance-topic">Lecture Topic</label>
            <input id="attendance-topic" name="topic" type="text" placeholder="Graph Algorithms" />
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

    const form = mountEl.querySelector('#attendance-form');
    form?.addEventListener('submit', async (ev) => {
      ev.preventDefault();
      const payload = Object.fromEntries(new FormData(form).entries());
      await client.create(payload);
      showToast('Smart Attendance Tracking updated');
      await this.render(mountEl, { api });
    });
  },
};
