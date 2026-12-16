import { renderDataTable, renderStatCards, showToast } from '../core/components.js';
import { createAiTutorApi } from './ai-tutor.api.js';

const COLUMNS = [{"key":"topic","label":"Topic"},{"key":"question","label":"Question"},{"key":"explanation","label":"AI Explanation"}];

export const aiTutorViewModule = {
  id: 'ai-tutor',
  title: 'AI Study Assistant & Tutor',
  category: 'AI Intelligence',

  async render(mountEl, { api }) {
    const client = createAiTutorApi(api);
    let rows = [];
    try {
      const data = await client.list();
      rows = data['sessions'] || [];
    } catch {
      rows = [];
    }

    mountEl.innerHTML = `
      <section class="card">
        <h2>AI Study Assistant & Tutor</h2>
        <p>Contextual concept explanations, interactive study flashcard generation, and practice quiz synthesis.</p>
        ${renderStatCards([
          { label: 'Module', value: 'ai-tutor' },
          { label: 'Records Loaded', value: rows.length },
        ])}
      </section>
      <section class="card">
        <h3>Create / Submit Record</h3>
        <form id="ai-tutor-form" class="form-grid">
          <div class="form-field">
            <label for="ai-tutor-studentUserId">Student User ID</label>
            <input id="ai-tutor-studentUserId" name="studentUserId" type="number" placeholder="1" />
          </div>
          <div class="form-field">
            <label for="ai-tutor-topic">Topic</label>
            <input id="ai-tutor-topic" name="topic" type="text" placeholder="Binary Trees" />
          </div>
          <div class="form-field">
            <label for="ai-tutor-question">Question</label>
            <input id="ai-tutor-question" name="question" type="text" placeholder="How does AVL balancing work?" />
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

    const form = mountEl.querySelector('#ai-tutor-form');
    form?.addEventListener('submit', async (ev) => {
      ev.preventDefault();
      const payload = Object.fromEntries(new FormData(form).entries());
      await client.create(payload);
      showToast('AI Study Assistant & Tutor updated');
      await this.render(mountEl, { api });
    });
  },
};
