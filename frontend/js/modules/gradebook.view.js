import { renderDataTable, renderStatCards, showToast } from '../core/components.js';
import { createGradebookApi } from './gradebook.api.js';

const COLUMNS = [{"key":"student_user_id","label":"Student"},{"key":"section_id","label":"Section"},{"key":"numeric_score","label":"Score"},{"key":"letter_grade","label":"Letter"},{"key":"grade_points","label":"Points"}];

export const gradebookViewModule = {
  id: 'gradebook',
  title: 'Gradebook & GPA Analytics',
  category: 'Academic Operations',

  async render(mountEl, { api }) {
    const client = createGradebookApi(api);
    let rows = [];
    try {
      const data = await client.list();
      rows = data['grades'] || [];
    } catch {
      rows = [];
    }

    mountEl.innerHTML = `
      <section class="card">
        <h2>Gradebook & GPA Analytics</h2>
        <p>Course grade recording, letter-to-point conversion, weighted transcript GPA, and class distribution analytics.</p>
        ${renderStatCards([
          { label: 'Module', value: 'gradebook' },
          { label: 'Records Loaded', value: rows.length },
        ])}
      </section>
      <section class="card">
        <h3>Create / Submit Record</h3>
        <form id="gradebook-form" class="form-grid">
          <div class="form-field">
            <label for="gradebook-studentUserId">Student User ID</label>
            <input id="gradebook-studentUserId" name="studentUserId" type="number" placeholder="1" />
          </div>
          <div class="form-field">
            <label for="gradebook-sectionId">Section ID</label>
            <input id="gradebook-sectionId" name="sectionId" type="number" placeholder="1" />
          </div>
          <div class="form-field">
            <label for="gradebook-numericScore">Numeric Score</label>
            <input id="gradebook-numericScore" name="numericScore" type="number" placeholder="92" />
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

    const form = mountEl.querySelector('#gradebook-form');
    form?.addEventListener('submit', async (ev) => {
      ev.preventDefault();
      const payload = Object.fromEntries(new FormData(form).entries());
      await client.create(payload);
      showToast('Gradebook & GPA Analytics updated');
      await this.render(mountEl, { api });
    });
  },
};
