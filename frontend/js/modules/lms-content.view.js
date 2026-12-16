import { renderDataTable, renderStatCards, showToast } from '../core/components.js';
import { createLmsContentApi } from './lms-content.api.js';

const COLUMNS = [{"key":"week_number","label":"Week"},{"key":"title","label":"Title"},{"key":"content_type","label":"Type"},{"key":"duration_minutes","label":"Minutes"}];

export const lmsContentViewModule = {
  id: 'lms-content',
  title: 'Learning Materials & LMS',
  category: 'Learning Platform',

  async render(mountEl, { api }) {
    const client = createLmsContentApi(api);
    let rows = [];
    try {
      const data = await client.list();
      rows = data['materials'] || [];
    } catch {
      rows = [];
    }

    mountEl.innerHTML = `
      <section class="card">
        <h2>Learning Materials & LMS</h2>
        <p>Course learning units, lecture notes, multimedia assets, and student completion progress tracking.</p>
        ${renderStatCards([
          { label: 'Module', value: 'lms-content' },
          { label: 'Records Loaded', value: rows.length },
        ])}
      </section>
      <section class="card">
        <h3>Create / Submit Record</h3>
        <form id="lms-content-form" class="form-grid">
          <div class="form-field">
            <label for="lms-content-courseId">Course ID</label>
            <input id="lms-content-courseId" name="courseId" type="number" placeholder="1" />
          </div>
          <div class="form-field">
            <label for="lms-content-weekNumber">Week</label>
            <input id="lms-content-weekNumber" name="weekNumber" type="number" placeholder="1" />
          </div>
          <div class="form-field">
            <label for="lms-content-title">Title</label>
            <input id="lms-content-title" name="title" type="text" placeholder="Week 1 Slides" />
          </div>
          <div class="form-field">
            <label for="lms-content-contentType">Type</label>
            <input id="lms-content-contentType" name="contentType" type="text" placeholder="lecture" />
          </div>
          <div class="form-field">
            <label for="lms-content-resourceUrl">Resource URL</label>
            <input id="lms-content-resourceUrl" name="resourceUrl" type="text" placeholder="https://campus.edu/slides.pdf" />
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

    const form = mountEl.querySelector('#lms-content-form');
    form?.addEventListener('submit', async (ev) => {
      ev.preventDefault();
      const payload = Object.fromEntries(new FormData(form).entries());
      await client.create(payload);
      showToast('Learning Materials & LMS updated');
      await this.render(mountEl, { api });
    });
  },
};
