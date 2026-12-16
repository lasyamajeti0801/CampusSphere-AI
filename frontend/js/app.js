import { ApiClient } from './core/api.js';
import { appState } from './core/state.js';
import { SpaRouter } from './core/router.js';
import { renderStatCards, escapeHtml } from './core/components.js';
import { authViewModule } from './modules/auth.view.js';
import { rbacViewModule } from './modules/rbac.view.js';
import { profilesViewModule } from './modules/profiles.view.js';
import { departmentsViewModule } from './modules/departments.view.js';
import { coursesViewModule } from './modules/courses.view.js';
import { sectionsViewModule } from './modules/sections.view.js';
import { enrollmentViewModule } from './modules/enrollment.view.js';
import { attendanceViewModule } from './modules/attendance.view.js';
import { assignmentsViewModule } from './modules/assignments.view.js';
import { gradebookViewModule } from './modules/gradebook.view.js';
import { aiAdvisorViewModule } from './modules/ai-advisor.view.js';
import { aiTutorViewModule } from './modules/ai-tutor.view.js';
import { lmsContentViewModule } from './modules/lms-content.view.js';
import { discussionsViewModule } from './modules/discussions.view.js';
import { messagingViewModule } from './modules/messaging.view.js';
import { notificationsViewModule } from './modules/notifications.view.js';
import { calendarViewModule } from './modules/calendar.view.js';
import { eventsViewModule } from './modules/events.view.js';
import { libraryViewModule } from './modules/library.view.js';
import { housingViewModule } from './modules/housing.view.js';
import { financeViewModule } from './modules/finance.view.js';
import { careerViewModule } from './modules/career.view.js';
import { researchViewModule } from './modules/research.view.js';
import { analyticsViewModule } from './modules/analytics.view.js';
import { adminViewModule } from './modules/admin.view.js';

export const FRONTEND_MODULES = [
  authViewModule,
  rbacViewModule,
  profilesViewModule,
  departmentsViewModule,
  coursesViewModule,
  sectionsViewModule,
  enrollmentViewModule,
  attendanceViewModule,
  assignmentsViewModule,
  gradebookViewModule,
  aiAdvisorViewModule,
  aiTutorViewModule,
  lmsContentViewModule,
  discussionsViewModule,
  messagingViewModule,
  notificationsViewModule,
  calendarViewModule,
  eventsViewModule,
  libraryViewModule,
  housingViewModule,
  financeViewModule,
  careerViewModule,
  researchViewModule,
  analyticsViewModule,
  adminViewModule,
];

export const apiClient = new ApiClient('', () => appState.get('token'));

export function createOverviewRenderer() {
  return async function renderOverview(mountEl) {
    let health = { modulesCount: FRONTEND_MODULES.length, migrationsApplied: 0 };
    try {
      health = await apiClient.get('/api/health');
    } catch {
      // fallback for offline unit rendering
    }
    mountEl.innerHTML = `
      <section class="hero-card">
        <h2>CampusSphere AI — Unified Workspace</h2>
        <p>Modular academic operations, student services, and institutional AI intelligence.</p>
        ${renderStatCards([
          { label: 'Active Modules', value: FRONTEND_MODULES.length },
          { label: 'API Modules', value: health.modulesCount ?? 0 },
          { label: 'DB Migrations', value: health.migrationsApplied ?? 0 },
          { label: 'Session Role', value: appState.get('user')?.role || 'Guest' },
        ])}
      </section>
      <section class="card">
        <h3>Registered Campus Modules</h3>
        <div class="stats-grid">
          ${FRONTEND_MODULES.map(
            (mod) => `
              <a class="stat-card nav-link" href="#/${escapeHtml(mod.id)}">
                <div class="stat-label">${escapeHtml(mod.category)}</div>
                <div class="stat-value" style="font-size:1.05rem">${escapeHtml(mod.title)}</div>
              </a>`,
          ).join('')}
        </div>
      </section>
    `;
  };
}

export function bootstrapApp() {
  if (typeof document === 'undefined') return null;
  const mountEl = document.getElementById('app-view');
  const navEl = document.getElementById('module-nav');
  const router = new SpaRouter(mountEl, createOverviewRenderer());

  for (const mod of FRONTEND_MODULES) {
    router.register(mod.id, (el) => mod.render(el, { api: apiClient, state: appState }));
  }

  if (navEl) {
    navEl.innerHTML = [
      '<a class="nav-link" href="#/overview">Overview</a>',
      ...FRONTEND_MODULES.map(
        (m) => `<a class="nav-link" href="#/${escapeHtml(m.id)}">${escapeHtml(m.title)}</a>`,
      ),
    ].join('');
  }

  const syncRoute = () => router.navigate(window.location.hash || '#/overview');
  window.addEventListener('hashchange', syncRoute);

  const themeBtn = document.getElementById('theme-toggle');
  if (themeBtn) {
    themeBtn.addEventListener('click', () => {
      const next = appState.get('theme') === 'dark' ? 'light' : 'dark';
      appState.set({ theme: next });
      document.documentElement.setAttribute('data-theme', next);
    });
  }

  syncRoute();
  return router;
}

if (typeof window !== 'undefined' && typeof document !== 'undefined') {
  window.addEventListener('DOMContentLoaded', () => bootstrapApp());
}
