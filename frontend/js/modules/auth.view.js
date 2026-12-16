import { escapeHtml, renderStatCards, showToast } from '../core/components.js';
import { createAuthApi } from './auth.api.js';

export const authViewModule = {
  id: 'auth',
  title: 'Authentication',
  category: 'Identity & Security',

  async render(mountEl, { api, state }) {
    const authApi = createAuthApi(api);
    const currentUser = state.get('user');

    mountEl.innerHTML = `
      <section class="card">
        <h2>Authentication &amp; Campus Identity</h2>
        <p>Sign in with your institutional credentials or register a new CampusSphere AI account.</p>
        ${renderStatCards([
          { label: 'Session Status', value: currentUser ? 'Authenticated' : 'Guest' },
          { label: 'Role', value: currentUser?.role || 'None' },
          { label: 'Email', value: currentUser?.email || 'Not signed in' },
        ])}
      </section>

      <section class="card">
        <h3>Sign In</h3>
        <form id="auth-login-form" class="form-grid">
          <div class="form-field">
            <label for="login-email">Institutional Email</label>
            <input id="login-email" name="email" type="email" required placeholder="student@campus.edu" />
          </div>
          <div class="form-field">
            <label for="login-password">Password</label>
            <input id="login-password" name="password" type="password" required minlength="8" />
          </div>
          <div class="form-field" style="align-self:end">
            <button type="submit" class="btn btn-primary">Sign In</button>
          </div>
        </form>
      </section>

      <section class="card">
        <h3>Register Account</h3>
        <form id="auth-register-form" class="form-grid">
          <div class="form-field">
            <label for="reg-name">Full Name</label>
            <input id="reg-name" name="fullName" type="text" required />
          </div>
          <div class="form-field">
            <label for="reg-email">Email</label>
            <input id="reg-email" name="email" type="email" required />
          </div>
          <div class="form-field">
            <label for="reg-password">Password</label>
            <input id="reg-password" name="password" type="password" required minlength="8" />
          </div>
          <div class="form-field">
            <label for="reg-role">Campus Role</label>
            <select id="reg-role" name="role">
              <option value="student">Student</option>
              <option value="faculty">Faculty</option>
              <option value="advisor">Advisor</option>
              <option value="staff">Staff</option>
            </select>
          </div>
          <div class="form-field" style="align-self:end">
            <button type="submit" class="btn btn-secondary">Create Account</button>
          </div>
        </form>
      </section>

      ${
        currentUser
          ? `<section class="card">
              <h3>Active Session</h3>
              <p>Signed in as <strong>${escapeHtml(currentUser.full_name || currentUser.email)}</strong></p>
              <button id="auth-logout-btn" type="button" class="btn btn-secondary">Sign Out</button>
            </section>`
          : ''
      }
    `;

    const loginForm = mountEl.querySelector('#auth-login-form');
    loginForm?.addEventListener('submit', async (ev) => {
      ev.preventDefault();
      const data = Object.fromEntries(new FormData(loginForm).entries());
      const res = await authApi.login(data);
      state.set({ token: res.accessToken, refreshToken: res.refreshToken, user: res.user });
      showToast(`Signed in as ${res.user.full_name}`);
      await this.render(mountEl, { api, state });
    });

    const regForm = mountEl.querySelector('#auth-register-form');
    regForm?.addEventListener('submit', async (ev) => {
      ev.preventDefault();
      const data = Object.fromEntries(new FormData(regForm).entries());
      const res = await authApi.register(data);
      showToast(`Account created for ${res.user.email}`);
      regForm.reset();
    });

    const logoutBtn = mountEl.querySelector('#auth-logout-btn');
    logoutBtn?.addEventListener('click', async () => {
      const refreshToken = state.get('refreshToken');
      if (refreshToken) {
        await authApi.logout(refreshToken).catch(() => {});
      }
      state.set({ token: null, refreshToken: null, user: null });
      showToast('Signed out');
      await this.render(mountEl, { api, state });
    });
  },
};
