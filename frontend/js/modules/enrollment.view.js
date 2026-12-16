import { renderDataTable, renderStatCards, showToast } from '../core/components.js';
import { createEnrollmentApi } from './enrollment.api.js';

const COLUMNS = [{"key":"student_name","label":"Student"},{"key":"course_code","label":"Course"},{"key":"section_code","label":"Section"},{"key":"status","label":"Status"}];

export const enrollmentViewModule = {
  id: 'enrollment',
  title: 'Registration & Waitlist Engine',
  category: 'Academic Core',

  async render(mountEl, { api }) {
    const client = createEnrollmentApi(api);
    let rows = [];
    try {
      const data = await client.list();
      rows = data['enrollments'] || [];
    } catch {
      rows = [];
    }

    mountEl.innerHTML = `
      <section class="card">
        <h2>Registration & Waitlist Engine</h2>
        <p>Student course registration, seat capacity tracking, and automatic FIFO waitlist promotion.</p>
        ${renderStatCards([
          { label: 'Module', value: 'enrollment' },
          { label: 'Records Loaded', value: rows.length },
        ])}
      </section>
      <section class="card">
        <h3>Create / Submit Record</h3>
        <form id="enrollment-form" class="form-grid">
          <div class="form-field">
            <label for="enrollment-studentUserId">Student User ID</label>
            <input id="enrollment-studentUserId" name="studentUserId" type="number" placeholder="1" />
          </div>
          <div class="form-field">
            <label for="enrollment-sectionId">Section ID</label>
            <input id="enrollment-sectionId" name="sectionId" type="number" placeholder="1" />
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

    const form = mountEl.querySelector('#enrollment-form');
    form?.addEventListener('submit', async (ev) => {
      ev.preventDefault();
      const payload = Object.fromEntries(new FormData(form).entries());
      await client.create(payload);
      showToast('Registration & Waitlist Engine updated');
      await this.render(mountEl, { api });
    });
  },
};
