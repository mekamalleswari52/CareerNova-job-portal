// ==========================================
//  CareerNova – register.js
// ==========================================

document.addEventListener('DOMContentLoaded', () => {
  initRoleToggle();
  initPasswordStrength();
  initPasswordToggle();
  initForm();
});

function initRoleToggle() {
  const btns = document.querySelectorAll('.role-btn');
  const seekerFields = document.querySelectorAll('.seeker-field');
  const employerFields = document.querySelectorAll('.employer-field');

  btns.forEach(btn => {
    btn.addEventListener('click', () => {
      btns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      if (btn.dataset.role === 'employer') {
        seekerFields.forEach(f => f.classList.add('hidden'));
        employerFields.forEach(f => f.classList.remove('hidden'));
      } else {
        seekerFields.forEach(f => f.classList.remove('hidden'));
        employerFields.forEach(f => f.classList.add('hidden'));
      }
    });
  });
}

function initPasswordStrength() {
  const input = document.getElementById('reg-password');
  const fill = document.getElementById('strength-fill');
  const label = document.getElementById('strength-label');

  input.addEventListener('input', () => {
    const val = input.value;
    const score = getStrengthScore(val);
    const configs = [
      { pct: 0, color: 'transparent', text: 'Enter a password' },
      { pct: 25, color: '#ef4444', text: 'Weak' },
      { pct: 50, color: '#f59e0b', text: 'Fair' },
      { pct: 75, color: '#3b82f6', text: 'Good' },
      { pct: 100, color: '#10b981', text: 'Strong' },
    ];
    const cfg = configs[score];
    fill.style.width = cfg.pct + '%';
    fill.style.background = cfg.color;
    label.textContent = cfg.text;
    label.style.color = cfg.color;
  });
}

function getStrengthScore(pw) {
  if (!pw) return 0;
  let score = 1;
  if (pw.length >= 8) score++;
  if (/[A-Z]/.test(pw) && /[a-z]/.test(pw)) score++;
  if (/[0-9]/.test(pw) && /[^A-Za-z0-9]/.test(pw)) score++;
  return score;
}

function initPasswordToggle() {
  const input = document.getElementById('reg-password');
  const btn = document.getElementById('toggle-pw-reg');
  if (!input || !btn) return;
  btn.addEventListener('click', () => {
    if (input.type === 'password') { input.type = 'text'; btn.textContent = '🙈'; }
    else { input.type = 'password'; btn.textContent = '👁'; }
  });
}

function initForm() {
  const form = document.getElementById('register-form');
  if (!form) return;

  form.addEventListener('submit', e => {
    e.preventDefault();
    clearErrors();

    let valid = true;
    const firstName = document.getElementById('first-name').value.trim();
    const email = document.getElementById('reg-email').value.trim();
    const password = document.getElementById('reg-password').value;
    const confirm = document.getElementById('confirm-password').value;
    const terms = document.getElementById('terms').checked;

    if (!firstName) {
      showError('err-first', 'First name is required.');
      document.getElementById('first-name').style.borderColor = 'var(--rose)';
      valid = false;
    }
    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      showError('err-email', 'Valid email is required.');
      document.getElementById('reg-email').style.borderColor = 'var(--rose)';
      valid = false;
    }
    if (!password || password.length < 8) {
      showError('err-password', 'Password must be at least 8 characters.');
      document.getElementById('reg-password').style.borderColor = 'var(--rose)';
      valid = false;
    }
    if (password !== confirm) {
      showError('err-confirm', 'Passwords do not match.');
      document.getElementById('confirm-password').style.borderColor = 'var(--rose)';
      valid = false;
    }
    if (!terms) {
      showError('err-terms', 'You must agree to the terms.');
      valid = false;
    }

    if (!valid) return;

    const btn = form.querySelector('button[type="submit"]');
    btn.textContent = 'Creating account…';
    btn.disabled = true;

    setTimeout(() => {
      window.location.href = 'index.html';
    }, 1500);
  });
}

function showError(id, msg) {
  const el = document.getElementById(id);
  if (el) el.textContent = msg;
}

function clearErrors() {
  document.querySelectorAll('.field-error').forEach(el => el.textContent = '');
  document.querySelectorAll('.form-group input').forEach(el => el.style.borderColor = '');
}
