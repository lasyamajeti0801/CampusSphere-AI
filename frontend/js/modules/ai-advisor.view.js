import { renderDataTable, renderStatCards, showToast } from '../core/components.js';
import { createAiAdvisorApi } from './ai-advisor.api.js';

const COLUMNS = [{"key":"student_user_id","label":"Student"},{"key":"career_goal","label":"Goal"},{"key":"credit_load","label":"Credits"},{"key":"ai_rationale","label":"AI Rationale"}];

export const aiAdvisorViewModule = {
  id: 'ai-advisor',
  title: 'AI Academic Advisor',
  category: 'AI Intelligence',

  async render(mountEl, { api }) {
    const client = createAiAdvisorApi(api);
    let rows = [];
    try {
      const data = await client.list();
      rows = data['plans'] || [];
    } catch {
      rows = [];
    }

    mountEl.innerHTML = `
      <section class="card">
        <h2>AI Academic Advisor</h2>
        <p>Degree audit gap analysis, prerequisite-aware course recommendations, and semester credit balancing.</p>
        ${renderStatCards([
          { label: 'Module', value: 'ai-advisor' },
          { label: 'Records Loaded', value: rows.length },
        ])}
      </section>
      <section class="card">
        <h3>Create / Submit Record</h3>
        <form id="ai-advisor-form" class="form-grid">
          <div class="form-field">
            <label for="ai-advisor-studentUserId">Student User ID</label>
            <input id="ai-advisor-studentUserId" name="studentUserId" type="number" placeholder="1" />
          </div>
          <div class="form-field">
            <label for="ai-advisor-careerGoal">Career Goal</label>
            <input id="ai-advisor-careerGoal" name="careerGoal" type="text" placeholder="AI Systems Engineer" />
          </div>
          <div class="form-field">
            <label for="ai-advisor-maxCredits">Max Credits</label>
            <input id="ai-advisor-maxCredits" name="maxCredits" type="number" placeholder="15" />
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

    const form = mountEl.querySelector('#ai-advisor-form');
    form?.addEventListener('submit', async (ev) => {
      ev.preventDefault();
      const payload = Object.fromEntries(new FormData(form).entries());
      await client.create(payload);
      showToast('AI Academic Advisor updated');
      await this.render(mountEl, { api });
    });
  },
};
