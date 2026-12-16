import { renderDataTable, renderStatCards, showToast } from '../core/components.js';
import { createCareerApi } from './career.api.js';

const COLUMNS = [{"key":"company","label":"Company"},{"key":"role_title","label":"Role"},{"key":"opportunity_type","label":"Type"},{"key":"location","label":"Location"}];

export const careerViewModule = {
  id: 'career',
  title: 'Career Services & Internships',
  category: 'Career & Research',

  async render(mountEl, { api }) {
    const client = createCareerApi(api);
    let rows = [];
    try {
      const data = await client.list();
      rows = data['opportunities'] || [];
    } catch {
      rows = [];
    }

    mountEl.innerHTML = `
      <section class="card">
        <h2>Career Services & Internships</h2>
        <p>Employer job/internship board, AI skill-overlap match scoring, and student applications.</p>
        ${renderStatCards([
          { label: 'Module', value: 'career' },
          { label: 'Records Loaded', value: rows.length },
        ])}
      </section>
      <section class="card">
        <h3>Create / Submit Record</h3>
        <form id="career-form" class="form-grid">
          <div class="form-field">
            <label for="career-company">Company</label>
            <input id="career-company" name="company" type="text" placeholder="Google" />
          </div>
          <div class="form-field">
            <label for="career-roleTitle">Role Title</label>
            <input id="career-roleTitle" name="roleTitle" type="text" placeholder="SWE Intern" />
          </div>
          <div class="form-field">
            <label for="career-requiredSkills">Required Skills</label>
            <input id="career-requiredSkills" name="requiredSkills" type="text" placeholder="TypeScript, SQL" />
          </div>
          <div class="form-field">
            <label for="career-location">Location</label>
            <input id="career-location" name="location" type="text" placeholder="Mountain View" />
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

    const form = mountEl.querySelector('#career-form');
    form?.addEventListener('submit', async (ev) => {
      ev.preventDefault();
      const payload = Object.fromEntries(new FormData(form).entries());
      await client.create(payload);
      showToast('Career Services & Internships updated');
      await this.render(mountEl, { api });
    });
  },
};
