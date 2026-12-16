import { renderDataTable, renderStatCards, showToast } from '../core/components.js';
import { createHousingApi } from './housing.api.js';

const COLUMNS = [{"key":"building","label":"Building"},{"key":"room_number","label":"Room"},{"key":"occupied_beds","label":"Occupied"},{"key":"bed_capacity","label":"Capacity"}];

export const housingViewModule = {
  id: 'housing',
  title: 'Campus Housing & Dining',
  category: 'Campus Services',

  async render(mountEl, { api }) {
    const client = createHousingApi(api);
    let rows = [];
    try {
      const data = await client.list();
      rows = data['rooms'] || [];
    } catch {
      rows = [];
    }

    mountEl.innerHTML = `
      <section class="card">
        <h2>Campus Housing & Dining</h2>
        <p>Dormitory room allocations, bed capacity checks, maintenance tickets, and meal plan balances.</p>
        ${renderStatCards([
          { label: 'Module', value: 'housing' },
          { label: 'Records Loaded', value: rows.length },
        ])}
      </section>
      <section class="card">
        <h3>Create / Submit Record</h3>
        <form id="housing-form" class="form-grid">
          <div class="form-field">
            <label for="housing-building">Dorm Building</label>
            <input id="housing-building" name="building" type="text" placeholder="North Hall" />
          </div>
          <div class="form-field">
            <label for="housing-roomNumber">Room Number</label>
            <input id="housing-roomNumber" name="roomNumber" type="text" placeholder="204B" />
          </div>
          <div class="form-field">
            <label for="housing-bedCapacity">Bed Capacity</label>
            <input id="housing-bedCapacity" name="bedCapacity" type="number" placeholder="2" />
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

    const form = mountEl.querySelector('#housing-form');
    form?.addEventListener('submit', async (ev) => {
      ev.preventDefault();
      const payload = Object.fromEntries(new FormData(form).entries());
      await client.create(payload);
      showToast('Campus Housing & Dining updated');
      await this.render(mountEl, { api });
    });
  },
};
