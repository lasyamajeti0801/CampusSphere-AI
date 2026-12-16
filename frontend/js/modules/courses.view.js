import { renderDataTable, renderStatCards, showToast } from '../core/components.js';
import { createCoursesApi } from './courses.api.js';

const COLUMNS = [{"key":"code","label":"Code"},{"key":"title","label":"Title"},{"key":"credits","label":"Credits"},{"key":"level","label":"Level"}];

export const coursesViewModule = {
  id: 'courses',
  title: 'Course Catalog & Prerequisites',
  category: 'Academic Core',

  async render(mountEl, { api }) {
    const client = createCoursesApi(api);
    let rows = [];
    try {
      const data = await client.list();
      rows = data['courses'] || [];
    } catch {
      rows = [];
    }

    mountEl.innerHTML = `
      <section class="card">
        <h2>Course Catalog & Prerequisites</h2>
        <p>Course definitions, credit hours, syllabus metadata, and prerequisite DAG cycle validation.</p>
        ${renderStatCards([
          { label: 'Module', value: 'courses' },
          { label: 'Records Loaded', value: rows.length },
        ])}
      </section>
      <section class="card">
        <h3>Create / Submit Record</h3>
        <form id="courses-form" class="form-grid">
          <div class="form-field">
            <label for="courses-departmentId">Department ID</label>
            <input id="courses-departmentId" name="departmentId" type="number" placeholder="1" />
          </div>
          <div class="form-field">
            <label for="courses-code">Course Code</label>
            <input id="courses-code" name="code" type="text" placeholder="CS101" />
          </div>
          <div class="form-field">
            <label for="courses-title">Course Title</label>
            <input id="courses-title" name="title" type="text" placeholder="Intro to AI" />
          </div>
          <div class="form-field">
            <label for="courses-credits">Credits</label>
            <input id="courses-credits" name="credits" type="number" placeholder="3" />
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

    const form = mountEl.querySelector('#courses-form');
    form?.addEventListener('submit', async (ev) => {
      ev.preventDefault();
      const payload = Object.fromEntries(new FormData(form).entries());
      await client.create(payload);
      showToast('Course Catalog & Prerequisites updated');
      await this.render(mountEl, { api });
    });
  },
};
