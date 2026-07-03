// ==========================================
//  CareerNova – jobs.js
// ==========================================

const ITEMS_PER_PAGE = 8;
let currentPage = 1;
let filteredJobs = [...JOBS];
let savedJobs = new Set(JSON.parse(localStorage.getItem('savedJobs') || '[]'));

document.addEventListener('DOMContentLoaded', () => {
  initSearch();
  initFilters();
  initSort();
  initModal();
  initHamburger();

  // Read URL params
  const params = new URLSearchParams(window.location.search);
  const q = params.get('q');
  const cat = params.get('cat');
  const id = params.get('id');

  if (q) document.getElementById('search-q').value = q;
  if (cat) {
    // pre-set category filter isn't in checkboxes, just search it
    document.getElementById('search-q').value = cat;
  }

  applyFilters();

  if (id) {
    const job = JOBS.find(j => j.id === parseInt(id));
    if (job) openModal(job);
  }
});

// ---- SEARCH ----
function initSearch() {
  const form = document.getElementById('job-search-form');
  form.addEventListener('submit', e => {
    e.preventDefault();
    currentPage = 1;
    applyFilters();
  });
  // Live search on input
  document.getElementById('search-q').addEventListener('input', debounce(() => {
    currentPage = 1;
    applyFilters();
  }, 300));
  document.getElementById('search-loc').addEventListener('input', debounce(() => {
    currentPage = 1;
    applyFilters();
  }, 300));
}

// ---- FILTERS ----
function initFilters() {
  document.querySelectorAll('.filter-type, .filter-exp, .filter-sal, .filter-mode').forEach(cb => {
    cb.addEventListener('change', () => {
      currentPage = 1;
      applyFilters();
    });
  });
  document.getElementById('clear-filters').addEventListener('click', () => {
    document.querySelectorAll('.filter-type, .filter-exp, .filter-sal, .filter-mode').forEach(cb => cb.checked = false);
    document.getElementById('search-q').value = '';
    document.getElementById('search-loc').value = '';
    currentPage = 1;
    applyFilters();
  });
}

// ---- SORT ----
function initSort() {
  document.getElementById('sort-select').addEventListener('change', () => {
    currentPage = 1;
    applyFilters();
  });
}

// ---- APPLY ALL FILTERS ----
function applyFilters() {
  const q = document.getElementById('search-q').value.trim().toLowerCase();
  const loc = document.getElementById('search-loc').value.trim().toLowerCase();

  const types = getChecked('.filter-type');
  const exps = getChecked('.filter-exp');
  const sals = getChecked('.filter-sal');
  const modes = getChecked('.filter-mode');

  filteredJobs = JOBS.filter(job => {
    // text search
    if (q && !`${job.title} ${job.company} ${job.tags.join(' ')} ${job.category}`.toLowerCase().includes(q)) return false;
    // location
    if (loc && !job.location.toLowerCase().includes(loc) && !(loc === 'remote' && job.mode === 'Remote')) return false;
    // type
    if (types.length && !types.includes(job.type)) return false;
    // experience
    if (exps.length && !exps.includes(job.exp)) return false;
    // work mode
    if (modes.length && !modes.includes(job.mode)) return false;
    // salary
    if (sals.length) {
      const sal = job.salaryMin;
      const match = sals.some(range => {
        if (range === '0-60') return sal < 60;
        if (range === '60-100') return sal >= 60 && sal < 100;
        if (range === '100-150') return sal >= 100 && sal < 150;
        if (range === '150+') return sal >= 150;
        return false;
      });
      if (!match) return false;
    }
    return true;
  });

  // sort
  const sort = document.getElementById('sort-select').value;
  if (sort === 'salary') filteredJobs.sort((a, b) => b.salaryMin - a.salaryMin);
  else if (sort === 'alpha') filteredJobs.sort((a, b) => a.title.localeCompare(b.title));

  renderJobs();
  renderPagination();
}

function getChecked(selector) {
  return Array.from(document.querySelectorAll(selector))
    .filter(cb => cb.checked).map(cb => cb.value);
}

// ---- RENDER JOBS ----
function renderJobs() {
  const list = document.getElementById('jobs-list');
  const count = document.getElementById('results-count');
  const start = (currentPage - 1) * ITEMS_PER_PAGE;
  const paginated = filteredJobs.slice(start, start + ITEMS_PER_PAGE);

  count.textContent = `${filteredJobs.length} job${filteredJobs.length !== 1 ? 's' : ''} found`;

  if (paginated.length === 0) {
    list.innerHTML = `<div style="text-align:center;padding:3rem;color:var(--muted)">
      <div style="font-size:2.5rem;margin-bottom:1rem">🔍</div>
      <h3 style="margin-bottom:.5rem">No jobs match your search</h3>
      <p>Try adjusting your filters or search terms.</p>
    </div>`;
    return;
  }

  list.innerHTML = paginated.map(job => `
    <div class="job-list-item" data-id="${job.id}">
      <div class="job-list-logo" style="background:${job.color}">${job.logo}</div>
      <div class="job-list-info">
        <strong>${job.title}</strong>
        <div class="company-loc">${job.company} · ${job.location}</div>
        <div class="job-card-tags">
          <span class="tag ${job.mode.toLowerCase()}">${job.mode}</span>
          <span class="tag">${job.type}</span>
          <span class="tag">${job.exp}</span>
          ${job.tags.slice(0,2).map(t => `<span class="tag">${t}</span>`).join('')}
        </div>
      </div>
      <div class="job-list-actions">
        <span class="job-list-salary">${job.salary}</span>
        <span class="posted-ago">${job.posted}</span>
        <button class="save-btn ${savedJobs.has(job.id) ? 'saved' : ''}" data-id="${job.id}">
          ${savedJobs.has(job.id) ? '♥ Saved' : '♡ Save'}
        </button>
      </div>
    </div>
  `).join('');

  // Click to open modal
  list.querySelectorAll('.job-list-item').forEach(item => {
    item.addEventListener('click', e => {
      if (e.target.classList.contains('save-btn')) return;
      const job = JOBS.find(j => j.id === parseInt(item.dataset.id));
      if (job) openModal(job);
    });
  });

  // Save buttons
  list.querySelectorAll('.save-btn').forEach(btn => {
    btn.addEventListener('click', e => {
      e.stopPropagation();
      const id = parseInt(btn.dataset.id);
      if (savedJobs.has(id)) {
        savedJobs.delete(id);
        btn.textContent = '♡ Save';
        btn.classList.remove('saved');
      } else {
        savedJobs.add(id);
        btn.textContent = '♥ Saved';
        btn.classList.add('saved');
      }
      localStorage.setItem('savedJobs', JSON.stringify([...savedJobs]));
    });
  });
}

// ---- PAGINATION ----
function renderPagination() {
  const total = Math.ceil(filteredJobs.length / ITEMS_PER_PAGE);
  const pg = document.getElementById('pagination');
  if (total <= 1) { pg.innerHTML = ''; return; }

  let html = '';
  if (currentPage > 1) html += `<button class="page-btn" data-page="${currentPage - 1}">‹</button>`;
  for (let i = 1; i <= total; i++) {
    html += `<button class="page-btn ${i === currentPage ? 'active' : ''}" data-page="${i}">${i}</button>`;
  }
  if (currentPage < total) html += `<button class="page-btn" data-page="${currentPage + 1}">›</button>`;
  pg.innerHTML = html;

  pg.querySelectorAll('.page-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      currentPage = parseInt(btn.dataset.page);
      renderJobs();
      renderPagination();
      document.querySelector('.jobs-main').scrollIntoView({ behavior: 'smooth' });
    });
  });
}

// ---- MODAL ----
function initModal() {
  const overlay = document.getElementById('modal-overlay');
  document.getElementById('modal-close').addEventListener('click', closeModal);
  overlay.addEventListener('click', e => { if (e.target === overlay) closeModal(); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') closeModal(); });
}

function openModal(job) {
  const overlay = document.getElementById('modal-overlay');
  const content = document.getElementById('modal-content');

  content.innerHTML = `
    <div class="modal-company-header">
      <div class="modal-logo" style="background:${job.color}">${job.logo}</div>
      <div>
        <h2>${job.title}</h2>
        <p>${job.company} · ${job.location}</p>
      </div>
    </div>
    <div class="modal-tags">
      <span class="tag ${job.mode.toLowerCase()}">${job.mode}</span>
      <span class="tag">${job.type}</span>
      <span class="tag">${job.exp} Level</span>
      ${job.tags.map(t => `<span class="tag">${t}</span>`).join('')}
    </div>
    <div class="modal-section">
      <h3>Salary</h3>
      <p style="font-weight:700;color:var(--indigo);font-size:1.1rem">${job.salary}</p>
    </div>
    <div class="modal-section">
      <h3>About the Role</h3>
      <p>${job.description}</p>
    </div>
    <div class="modal-section">
      <h3>Requirements</h3>
      <ul>${job.requirements.map(r => `<li>${r}</li>`).join('')}</ul>
    </div>
    <div class="modal-section">
      <h3>Benefits & Perks</h3>
      <ul>${job.benefits.map(b => `<li>${b}</li>`).join('')}</ul>
    </div>
    <div class="modal-apply">
      <button class="btn-primary" onclick="applyNow(${job.id})">Apply Now</button>
      <button class="btn-ghost" onclick="saveJob(${job.id})">
        ${savedJobs.has(job.id) ? '♥ Saved' : '♡ Save Job'}
      </button>
    </div>
  `;

  overlay.classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeModal() {
  document.getElementById('modal-overlay').classList.remove('open');
  document.body.style.overflow = '';
}

window.applyNow = function(id) {
  const job = JOBS.find(j => j.id === id);
  alert(`Redirecting to ${job.company}'s application page...\n\n(In a real app, this would go to the employer's ATS or an application form.)`);
};

window.saveJob = function(id) {
  if (savedJobs.has(id)) {
    savedJobs.delete(id);
  } else {
    savedJobs.add(id);
  }
  localStorage.setItem('savedJobs', JSON.stringify([...savedJobs]));
  // Re-render modal
  const job = JOBS.find(j => j.id === id);
  if (job) openModal(job);
};

// ---- UTILS ----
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
