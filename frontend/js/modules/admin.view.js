import { renderDataTable, renderStatCards, showToast } from '../core/components.js';
import { createAdminApi } from './admin.api.js';

const COLUMNS = [{"key":"id","label":"ID"},{"key":"action","label":"Action"},{"key":"resource","label":"Resource"},{"key":"created_at","label":"Timestamp"}];

export const adminViewModule = {
  id: 'admin',
  title: 'System Admin & AI Governance',
  category: 'Governance & Admin',

  async render(mountEl, { api }) {
    const client = createAdminApi(api);
    let rows = [];
    try {
      const data = await client.list();
      rows = data['audits'] || [];
    } catch {
      rows = [];
    }

    mountEl.innerHTML = `
      <section class="card">
        <h2>System Admin & AI Governance</h2>
        <p>Immutable audit trail logging, campus feature flags, and AI usage quota governance.</p>
        ${renderStatCards([
          { label: 'Module', value: 'admin' },
          { label: 'Records Loaded', value: rows.length },
        ])}
      </section>
      <section class="card">
        <h3>Create / Submit Record</h3>
        <form id="admin-form" class="form-grid">
          <div class="form-field">
            <label for="admin-action">Audit Action</label>
            <input id="admin-action" name="action" type="text" placeholder="CONFIG_UPDATE" />
          </div>
          <div class="form-field">
            <label for="admin-resource">Resource</label>
            <input id="admin-resource" name="resource" type="text" placeholder="ai-governance" />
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

    const form = mountEl.querySelector('#admin-form');
    form?.addEventListener('submit', async (ev) => {
      ev.preventDefault();
      const payload = Object.fromEntries(new FormData(form).entries());
      await client.create(payload);
      showToast('System Admin & AI Governance updated');
      await this.render(mountEl, { api });
    });
  },
};
