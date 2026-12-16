import { renderDataTable, renderStatCards, showToast } from '../core/components.js';
import { createAnalyticsApi } from './analytics.api.js';

const COLUMNS = [{"key":"student_user_id","label":"Student"},{"key":"risk_score","label":"Risk Score"},{"key":"risk_tier","label":"Risk Tier"},{"key":"assessed_at","label":"Assessed At"}];

export const analyticsViewModule = {
  id: 'analytics',
  title: 'Institutional Retention Analytics',
  category: 'AI Intelligence',

  async render(mountEl, { api }) {
    const client = createAnalyticsApi(api);
    let rows = [];
    try {
      const data = await client.list();
      rows = data['assessments'] || [];
    } catch {
      rows = [];
    }

    mountEl.innerHTML = `
      <section class="card">
        <h2>Institutional Retention Analytics</h2>
        <p>AI student retention risk scoring combining attendance, GPA, and enrollment indicators, plus institutional KPIs.</p>
        ${renderStatCards([
          { label: 'Module', value: 'analytics' },
          { label: 'Records Loaded', value: rows.length },
        ])}
      </section>
      <section class="card">
        <h3>Create / Submit Record</h3>
        <form id="analytics-form" class="form-grid">
          <div class="form-field">
            <label for="analytics-studentUserId">Student User ID</label>
            <input id="analytics-studentUserId" name="studentUserId" type="number" placeholder="1" />
          </div>
          <div class="form-field">
            <label for="analytics-attendanceRate">Attendance %</label>
            <input id="analytics-attendanceRate" name="attendanceRate" type="number" placeholder="88" />
          </div>
          <div class="form-field">
            <label for="analytics-gpa">GPA</label>
            <input id="analytics-gpa" name="gpa" type="number" placeholder="3.2" />
          </div>
          <div class="form-field">
            <label for="analytics-missedAssignments">Missed Tasks</label>
            <input id="analytics-missedAssignments" name="missedAssignments" type="number" placeholder="0" />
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

    const form = mountEl.querySelector('#analytics-form');
    form?.addEventListener('submit', async (ev) => {
      ev.preventDefault();
      const payload = Object.fromEntries(new FormData(form).entries());
      await client.create(payload);
      showToast('Institutional Retention Analytics updated');
      await this.render(mountEl, { api });
    });
  },
};
