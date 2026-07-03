// ==========================================
//  CareerNova – post-job.js
// ==========================================

document.addEventListener('DOMContentLoaded', () => {
  initForm();
  initHamburger();
});

function initForm() {
  const form = document.getElementById('post-job-form');
  if (!form) return;

  form.addEventListener('submit', e => {
    e.preventDefault();
    if (validate()) {
      submitForm();
    }
  });
}

function validate() {
  let valid = true;

  const fields = [
    { id: 'job-title', errId: 'err-title', msg: 'Job title is required.' },
    { id: 'job-company', errId: 'err-company', msg: 'Company name is required.' },
    { id: 'job-category', errId: 'err-category', msg: 'Please select a category.' },
    { id: 'job-desc', errId: 'err-desc', msg: 'Job description is required.' },
  ];

  // Clear previous errors
  document.querySelectorAll('.field-error').forEach(el => el.textContent = '');
  document.querySelectorAll('.form-group input, .form-group select, .form-group textarea').forEach(el => {
    el.style.borderColor = '';
  });

  fields.forEach(({ id, errId, msg }) => {
    const el = document.getElementById(id);
    const err = document.getElementById(errId);
    if (el && !el.value.trim()) {
      if (err) err.textContent = msg;
      el.style.borderColor = 'var(--rose)';
      el.focus();
      valid = false;
    }
  });

  // Email validation
  const emailEl = document.getElementById('contact-email');
  const errEmail = document.getElementById('err-email');
  if (emailEl && !emailEl.value.trim()) {
    errEmail.textContent = 'Contact email is required.';
    emailEl.style.borderColor = 'var(--rose)';
    valid = false;
  } else if (emailEl && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailEl.value)) {
    errEmail.textContent = 'Please enter a valid email address.';
    emailEl.style.borderColor = 'var(--rose)';
    valid = false;
  }

  return valid;
}

function submitForm() {
  const btn = document.querySelector('#post-job-form button[type="submit"]');
  btn.textContent = 'Posting…';
  btn.disabled = true;

  // Simulate API call
  setTimeout(() => {
    document.getElementById('post-job-form').classList.add('hidden');
    document.getElementById('success-msg').classList.remove('hidden');
  }, 1500);
}

function initHamburger() {
  const btn = document.getElementById('hamburger');
  const nav = document.querySelector('.navbar');
  if (!btn || !nav) return;
  btn.addEventListener('click', () => nav.classList.toggle('menu-open'));
}
