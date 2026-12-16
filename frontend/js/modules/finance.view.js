import { renderDataTable, renderStatCards, showToast } from '../core/components.js';
import { createFinanceApi } from './finance.api.js';

const COLUMNS = [{"key":"student_user_id","label":"Student"},{"key":"entry_type","label":"Type"},{"key":"amount_cents","label":"Cents"},{"key":"description","label":"Description"}];

export const financeViewModule = {
  id: 'finance',
  title: 'Tuition Billing & Aid',
  category: 'Campus Services',

  async render(mountEl, { api }) {
    const client = createFinanceApi(api);
    let rows = [];
    try {
      const data = await client.list();
      rows = data['entries'] || [];
    } catch {
      rows = [];
    }

    mountEl.innerHTML = `
      <section class="card">
        <h2>Tuition Billing & Aid</h2>
        <p>Student tuition fee ledgers, scholarship credits, installment payments, and real-time balance computation.</p>
        ${renderStatCards([
          { label: 'Module', value: 'finance' },
          { label: 'Records Loaded', value: rows.length },
        ])}
      </section>
      <section class="card">
        <h3>Create / Submit Record</h3>
        <form id="finance-form" class="form-grid">
          <div class="form-field">
            <label for="finance-studentUserId">Student User ID</label>
            <input id="finance-studentUserId" name="studentUserId" type="number" placeholder="1" />
          </div>
          <div class="form-field">
            <label for="finance-entryType">Type</label>
            <input id="finance-entryType" name="entryType" type="text" placeholder="charge" />
          </div>
          <div class="form-field">
            <label for="finance-amountCents">Amount (cents)</label>
            <input id="finance-amountCents" name="amountCents" type="number" placeholder="150000" />
          </div>
          <div class="form-field">
            <label for="finance-description">Description</label>
            <input id="finance-description" name="description" type="text" placeholder="Spring Tuition" />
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

    const form = mountEl.querySelector('#finance-form');
    form?.addEventListener('submit', async (ev) => {
      ev.preventDefault();
      const payload = Object.fromEntries(new FormData(form).entries());
      await client.create(payload);
      showToast('Tuition Billing & Aid updated');
      await this.render(mountEl, { api });
    });
  },
};
