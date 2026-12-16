import { renderDataTable, renderStatCards, showToast } from '../core/components.js';
import { createAssignmentsApi } from './assignments.api.js';

const COLUMNS = [{"key":"title","label":"Title"},{"key":"max_points","label":"Points"},{"key":"weight_percent","label":"Weight %"},{"key":"due_at","label":"Due"}];

export const assignmentsViewModule = {
  id: 'assignments',
  title: 'Assignments & Rubric Submissions',
  category: 'Academic Operations',

  async render(mountEl, { api }) {
    const client = createAssignmentsApi(api);
    let rows = [];
    try {
      const data = await client.list();
      rows = data['assignments'] || [];
    } catch {
      rows = [];
    }

    mountEl.innerHTML = `
      <section class="card">
        <h2>Assignments & Rubric Submissions</h2>
        <p>Coursework definitions, late penalty calculation, student submissions, and rubric grading.</p>
        ${renderStatCards([
          { label: 'Module', value: 'assignments' },
          { label: 'Records Loaded', value: rows.length },
        ])}
      </section>
      <section class="card">
        <h3>Create / Submit Record</h3>
        <form id="assignments-form" class="form-grid">
          <div class="form-field">
            <label for="assignments-sectionId">Section ID</label>
            <input id="assignments-sectionId" name="sectionId" type="number" placeholder="1" />
          </div>
          <div class="form-field">
            <label for="assignments-title">Title</label>
            <input id="assignments-title" name="title" type="text" placeholder="Project Milestone 1" />
          </div>
          <div class="form-field">
            <label for="assignments-dueAt">Due Date (ISO)</label>
            <input id="assignments-dueAt" name="dueAt" type="text" placeholder="2026-10-01T23:59:00Z" />
          </div>
          <div class="form-field">
            <label for="assignments-maxPoints">Max Points</label>
            <input id="assignments-maxPoints" name="maxPoints" type="number" placeholder="100" />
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

    const form = mountEl.querySelector('#assignments-form');
    form?.addEventListener('submit', async (ev) => {
      ev.preventDefault();
      const payload = Object.fromEntries(new FormData(form).entries());
      await client.create(payload);
      showToast('Assignments & Rubric Submissions updated');
      await this.render(mountEl, { api });
    });
  },
};
