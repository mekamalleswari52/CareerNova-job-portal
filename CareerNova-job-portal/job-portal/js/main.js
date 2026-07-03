// ==========================================
//  CareerNova – main.js  (homepage)
// ==========================================

document.addEventListener('DOMContentLoaded', () => {
  renderFeaturedJobs();
  initHamburger();
});

function renderFeaturedJobs() {
  const grid = document.getElementById('featured-jobs');
  if (!grid) return;
  const featured = JOBS.slice(0, 6);
  grid.innerHTML = featured.map(createJobCard).join('');
  grid.querySelectorAll('.job-card').forEach(card => {
    card.addEventListener('click', () => {
      window.location.href = `jobs.html?id=${card.dataset.id}`;
    });
  });
}

function createJobCard(job) {
  return `
    <div class="job-card" data-id="${job.id}">
      <div class="job-card-header">
        <div class="company-logo" style="background:${job.color}">${job.logo}</div>
        <div class="job-card-meta">
          <strong>${job.title}</strong>
          <span>${job.company} · ${job.location}</span>
        </div>
      </div>
      <div class="job-card-tags">
        <span class="tag ${job.mode.toLowerCase()}">${job.mode}</span>
        <span class="tag">${job.type}</span>
        ${job.tags.slice(0,2).map(t => `<span class="tag">${t}</span>`).join('')}
      </div>
      <div class="job-card-footer">
        <span class="salary">${job.salary}</span>
        <span class="posted-ago">${job.posted}</span>
      </div>
    </div>
  `;
}

function initHamburger() {
  const btn = document.getElementById('hamburger');
  const nav = document.querySelector('.navbar');
  if (!btn || !nav) return;
  btn.addEventListener('click', () => nav.classList.toggle('menu-open'));
}
