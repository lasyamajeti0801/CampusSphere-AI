import { renderDataTable, renderStatCards, showToast } from '../core/components.js';
import { createResearchApi } from './research.api.js';

const COLUMNS = [{"key":"name","label":"Lab"},{"key":"focus_area","label":"Focus Area"},{"key":"grant_budget_cents","label":"Grant (cents)"}];

export const researchViewModule = {
  id: 'research',
  title: 'Research Labs & Grants',
  category: 'Career & Research',

  async render(mountEl, { api }) {
    const client = createResearchApi(api);
    let rows = [];
    try {
      const data = await client.list();
      rows = data['labs'] || [];
    } catch {
      rows = [];
    }

    mountEl.innerHTML = `
      <section class="card">
        <h2>Research Labs & Grants</h2>
        <p>Faculty research labs, grant-funded projects, student research roles, and milestone tracking.</p>
        ${renderStatCards([
          { label: 'Module', value: 'research' },
          { label: 'Records Loaded', value: rows.length },
        ])}
      </section>
      <section class="card">
        <h3>Create / Submit Record</h3>
        <form id="research-form" class="form-grid">
          <div class="form-field">
            <label for="research-name">Lab Name</label>
            <input id="research-name" name="name" type="text" placeholder="AI Safety Lab" />
          </div>
          <div class="form-field">
            <label for="research-focusArea">Focus Area</label>
            <input id="research-focusArea" name="focusArea" type="text" placeholder="Interpretability" />
          </div>
          <div class="form-field">
            <label for="research-grantBudgetCents">Grant Budget (cents)</label>
            <input id="research-grantBudgetCents" name="grantBudgetCents" type="number" placeholder="10000000" />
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

    const form = mountEl.querySelector('#research-form');
    form?.addEventListener('submit', async (ev) => {
      ev.preventDefault();
      const payload = Object.fromEntries(new FormData(form).entries());
      await client.create(payload);
      showToast('Research Labs & Grants updated');
      await this.render(mountEl, { api });
    });
  },
};
