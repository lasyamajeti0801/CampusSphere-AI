import { renderDataTable, renderStatCards, showToast } from '../core/components.js';
import { createRbacApi } from './rbac.api.js';

const COLUMNS = [{"key":"code","label":"Code"},{"key":"resource","label":"Resource"},{"key":"action","label":"Action"},{"key":"description","label":"Description"}];

export const rbacViewModule = {
  id: 'rbac',
  title: 'Access Control (RBAC)',
  category: 'Identity & Security',

  async render(mountEl, { api }) {
    const client = createRbacApi(api);
    let rows = [];
    try {
      const data = await client.list();
      rows = data['permissions'] || [];
    } catch {
      rows = [];
    }

    mountEl.innerHTML = `
      <section class="card">
        <h2>Access Control (RBAC)</h2>
        <p>Fine-grained role permissions, department-scoped role bindings, and policy evaluation.</p>
        ${renderStatCards([
          { label: 'Module', value: 'rbac' },
          { label: 'Records Loaded', value: rows.length },
        ])}
      </section>
      <section class="card">
        <h3>Create / Submit Record</h3>
        <form id="rbac-form" class="form-grid">
          <div class="form-field">
            <label for="rbac-code">Permission Code</label>
            <input id="rbac-code" name="code" type="text" placeholder="courses:write" />
          </div>
          <div class="form-field">
            <label for="rbac-resource">Resource</label>
            <input id="rbac-resource" name="resource" type="text" placeholder="courses" />
          </div>
          <div class="form-field">
            <label for="rbac-action">Action</label>
            <input id="rbac-action" name="action" type="text" placeholder="write" />
          </div>
          <div class="form-field">
            <label for="rbac-description">Description</label>
            <input id="rbac-description" name="description" type="text" placeholder="Create or edit courses" />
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

    const form = mountEl.querySelector('#rbac-form');
    form?.addEventListener('submit', async (ev) => {
      ev.preventDefault();
      const payload = Object.fromEntries(new FormData(form).entries());
      await client.create(payload);
      showToast('Access Control (RBAC) updated');
      await this.render(mountEl, { api });
    });
  },
};
