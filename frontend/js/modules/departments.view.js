import { renderDataTable, renderStatCards, showToast } from '../core/components.js';
import { createDepartmentsApi } from './departments.api.js';

const COLUMNS = [{"key":"code","label":"Code"},{"key":"name","label":"Name"},{"key":"school","label":"School"},{"key":"program_count","label":"Programs"}];

export const departmentsViewModule = {
  id: 'departments',
  title: 'Academic Departments & Programs',
  category: 'Academic Core',

  async render(mountEl, { api }) {
    const client = createDepartmentsApi(api);
    let rows = [];
    try {
      const data = await client.list();
      rows = data['departments'] || [];
    } catch {
      rows = [];
    }

    mountEl.innerHTML = `
      <section class="card">
        <h2>Academic Departments & Programs</h2>
        <p>Academic schools, departments, degree programs, and credit requirements.</p>
        ${renderStatCards([
          { label: 'Module', value: 'departments' },
          { label: 'Records Loaded', value: rows.length },
        ])}
      </section>
      <section class="card">
        <h3>Create / Submit Record</h3>
        <form id="departments-form" class="form-grid">
          <div class="form-field">
            <label for="departments-code">Department Code</label>
            <input id="departments-code" name="code" type="text" placeholder="CS" />
          </div>
          <div class="form-field">
            <label for="departments-name">Department Name</label>
            <input id="departments-name" name="name" type="text" placeholder="Computer Science" />
          </div>
          <div class="form-field">
            <label for="departments-school">School</label>
            <input id="departments-school" name="school" type="text" placeholder="School of Engineering" />
          </div>
          <div class="form-field">
            <label for="departments-building">Building</label>
            <input id="departments-building" name="building" type="text" placeholder="Turing Hall" />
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

    const form = mountEl.querySelector('#departments-form');
    form?.addEventListener('submit', async (ev) => {
      ev.preventDefault();
      const payload = Object.fromEntries(new FormData(form).entries());
      await client.create(payload);
      showToast('Academic Departments & Programs updated');
      await this.render(mountEl, { api });
    });
  },
};
