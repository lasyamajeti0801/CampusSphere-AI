export function escapeHtml(value) {
  return String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export function renderStatCards(items = []) {
  return `<div class="stats-grid">${items
    .map(
      (item) => `
      <div class="stat-card">
        <div class="stat-label">${escapeHtml(item.label)}</div>
        <div class="stat-value">${escapeHtml(item.value)}</div>
      </div>`,
    )
    .join('')}</div>`;
}

export function renderDataTable(columns = [], rows = [], emptyMessage = 'No records yet.') {
  if (!rows.length) {
    return `<p class="empty-state">${escapeHtml(emptyMessage)}</p>`;
  }
  const head = columns.map((c) => `<th>${escapeHtml(c.label)}</th>`).join('');
  const body = rows
    .map(
      (row) =>
        `<tr>${columns
          .map((c) => `<td>${escapeHtml(typeof c.format === 'function' ? c.format(row[c.key], row) : row[c.key])}</td>`)
          .join('')}</tr>`,
    )
    .join('');

  return `<table class="data-table"><thead><tr>${head}</tr></thead><tbody>${body}</tbody></table>`;
}

export function showToast(message) {
  if (typeof document === 'undefined') return;
  const region = document.getElementById('toast-region');
  if (!region) return;
  const el = document.createElement('div');
  el.className = 'toast';
  el.textContent = message;
  region.appendChild(el);
  setTimeout(() => el.remove(), 3500);
}
