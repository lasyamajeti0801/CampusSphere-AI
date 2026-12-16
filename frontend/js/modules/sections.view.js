import { renderDataTable, renderStatCards, showToast } from '../core/components.js';
import { createSectionsApi } from './sections.api.js';

const COLUMNS = [{"key":"course_code","label":"Course"},{"key":"section_code","label":"Section"},{"key":"room","label":"Room"},{"key":"days_pattern","label":"Days"},{"key":"capacity","label":"Cap"}];

export const sectionsViewModule = {
  id: 'sections',
  title: 'Term Scheduling & Sections',
  category: 'Academic Core',

  async render(mountEl, { api }) {
    const client = createSectionsApi(api);
    let rows = [];
    try {
      const data = await client.list();
      rows = data['sections'] || [];
    } catch {
      rows = [];
    }

    mountEl.innerHTML = `
      <section class="card">
        <h2>Term Scheduling & Sections</h2>
        <p>Academic terms, course section offerings, room capacities, and schedule conflict detection.</p>
        ${renderStatCards([
          { label: 'Module', value: 'sections' },
          { label: 'Records Loaded', value: rows.length },
        ])}
      </section>
      <section class="card">
        <h3>Create / Submit Record</h3>
        <form id="sections-form" class="form-grid">
          <div class="form-field">
            <label for="sections-termId">Term ID</label>
            <input id="sections-termId" name="termId" type="number" placeholder="1" />
          </div>
          <div class="form-field">
            <label for="sections-courseId">Course ID</label>
            <input id="sections-courseId" name="courseId" type="number" placeholder="1" />
          </div>
          <div class="form-field">
            <label for="sections-sectionCode">Section Code</label>
            <input id="sections-sectionCode" name="sectionCode" type="text" placeholder="01" />
          </div>
          <div class="form-field">
            <label for="sections-room">Room</label>
            <input id="sections-room" name="room" type="text" placeholder="ENG-204" />
          </div>
          <div class="form-field">
            <label for="sections-daysPattern">Days</label>
            <input id="sections-daysPattern" name="daysPattern" type="text" placeholder="MWF" />
          </div>
          <div class="form-field">
            <label for="sections-startMinute">Start Min</label>
            <input id="sections-startMinute" name="startMinute" type="number" placeholder="600" />
          </div>
          <div class="form-field">
            <label for="sections-endMinute">End Min</label>
            <input id="sections-endMinute" name="endMinute" type="number" placeholder="650" />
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

    const form = mountEl.querySelector('#sections-form');
    form?.addEventListener('submit', async (ev) => {
      ev.preventDefault();
      const payload = Object.fromEntries(new FormData(form).entries());
      await client.create(payload);
      showToast('Term Scheduling & Sections updated');
      await this.render(mountEl, { api });
    });
  },
};
