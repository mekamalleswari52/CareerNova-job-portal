// ==========================================
// CareerNova – companies.js
// ==========================================

document.addEventListener('DOMContentLoaded', () => {
  renderCompanies(COMPANIES);
  initSearch();
  initHamburger();
});

function renderCompanies(list) {
  const grid = document.getElementById('companies-grid');
  if (!list.length) {
    grid.innerHTML = `<div style="grid-column:1/-1;text-align:center;padding:3rem;color:var(--muted)">
      <div style="font-size:2.5rem;margin-bottom:1rem">🏢</div>
      <h3>No companies found</h3>
    </div>`;
    return;
  }
  grid.innerHTML = list.map(c => `
    <div class="company-card">
      <div class="company-card-logo" style="background:${c.color}">${c.logo}</div>
      <h3>${c.name}</h3>
      <p class="industry">${c.industry}</p>
      <p class="open-roles">${c.roles} open roles</p>
      <p class="location-tag">📍 ${c.location}</p>
      <div style="margin-top:1rem;padding-top:1rem;border-top:1px solid var(--border);display:flex;justify-content:space-between;font-size:.8rem;color:var(--muted)">
        <span>${c.size} employees</span>
        <span>Est. ${c.founded}</span>
      </div>
      <a href="jobs.html?q=${encodeURIComponent(c.name)}" class="btn-outline full-width" style="margin-top:1rem;display:flex;justify-content:center">
        View Jobs →
      </a>
    </div>
  `).join('');
}

function initSearch() {
  document.getElementById('company-search').addEventListener('input', debounce(e => {
    const q = e.target.value.trim().toLowerCase();
    const filtered = COMPANIES.filter(c =>
      c.name.toLowerCase().includes(q) ||
      c.industry.toLowerCase().includes(q) ||
      c.location.toLowerCase().includes(q)
    );
    renderCompanies(filtered);
  }, 250));
}

function debounce(fn, delay) {
  let t;
  return (...args) => { clearTimeout(t); t = setTimeout(() => fn(...args), delay); };
}

function initHamburger() {
  const btn = document.getElementById('hamburger');
  const nav = document.querySelector('.navbar');
  if (!btn || !nav) return;
  btn.addEventListener('click', () => nav.classList.toggle('menu-open'));
}
