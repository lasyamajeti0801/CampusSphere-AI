import { renderDataTable, renderStatCards, showToast } from '../core/components.js';
import { createProfilesApi } from './profiles.api.js';

const COLUMNS = [{"key":"user_id","label":"User ID"},{"key":"display_name","label":"Name"},{"key":"classification","label":"Type"},{"key":"major_or_title","label":"Major / Title"}];

export const profilesViewModule = {
  id: 'profiles',
  title: 'Student & Faculty Profiles',
  category: 'Campus Directory',

  async render(mountEl, { api }) {
    const client = createProfilesApi(api);
    let rows = [];
    try {
      const data = await client.list();
      rows = data['profiles'] || [];
    } catch {
      rows = [];
    }

    mountEl.innerHTML = `
      <section class="card">
        <h2>Student & Faculty Profiles</h2>
        <p>Academic directory profiles, bios, skills, cohort years, and campus search.</p>
        ${renderStatCards([
          { label: 'Module', value: 'profiles' },
          { label: 'Records Loaded', value: rows.length },
        ])}
      </section>
      <section class="card">
        <h3>Create / Submit Record</h3>
        <form id="profiles-form" class="form-grid">
          <div class="form-field">
            <label for="profiles-userId">User ID</label>
            <input id="profiles-userId" name="userId" type="number" placeholder="1" />
          </div>
          <div class="form-field">
            <label for="profiles-displayName">Display Name</label>
            <input id="profiles-displayName" name="displayName" type="text" placeholder="Maya Lin" />
          </div>
          <div class="form-field">
            <label for="profiles-classification">Classification</label>
            <input id="profiles-classification" name="classification" type="text" placeholder="undergraduate" />
          </div>
          <div class="form-field">
            <label for="profiles-majorOrTitle">Major / Title</label>
            <input id="profiles-majorOrTitle" name="majorOrTitle" type="text" placeholder="Computer Science" />
          </div>
          <div class="form-field">
            <label for="profiles-skills">Skills (comma separated)</label>
            <input id="profiles-skills" name="skills" type="text" placeholder="Python, SQL" />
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

    const form = mountEl.querySelector('#profiles-form');
    form?.addEventListener('submit', async (ev) => {
      ev.preventDefault();
      const payload = Object.fromEntries(new FormData(form).entries());
      await client.create(payload);
      showToast('Student & Faculty Profiles updated');
      await this.render(mountEl, { api });
    });
  },
};
