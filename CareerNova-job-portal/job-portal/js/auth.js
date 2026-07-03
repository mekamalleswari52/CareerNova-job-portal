// ==========================================
//  CareerNova – auth.js  (login)
// ==========================================

document.addEventListener('DOMContentLoaded', () => {
  initLoginForm();
  initPasswordToggle('password', 'toggle-pw');
});

function initLoginForm() {
  const form = document.getElementById('login-form');
  if (!form) return;

  form.addEventListener('submit', e => {
    e.preventDefault();
    clearErrors();

    const email = document.getElementById('email').value.trim();
    const password = document.getElementById('password').value;
    let valid = true;

    if (!email) {
      showError('err-email', 'Email is required.');
      document.getElementById('email').style.borderColor = 'var(--rose)';
      valid = false;
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      showError('err-email', 'Please enter a valid email.');
      document.getElementById('email').style.borderColor = 'var(--rose)';
      valid = false;
    }

    if (!password) {
      showError('err-password', 'Password is required.');
      document.getElementById('password').style.borderColor = 'var(--rose)';
      valid = false;
    } else if (password.length < 8) {
      showError('err-password', 'Password must be at least 8 characters.');
      document.getElementById('password').style.borderColor = 'var(--rose)';
      valid = false;
    }

    if (!valid) return;

    const btn = document.getElementById('login-btn');
    btn.textContent = 'Signing in…';
    btn.disabled = true;

    setTimeout(() => {
      // Demo: any valid-looking email works
      if (email.includes('@')) {
        window.location.href = 'index.html';
      } else {
        const errDiv = document.getElementById('login-error');
        errDiv.textContent = 'Incorrect email or password.';
        errDiv.classList.remove('hidden');
        btn.textContent = 'Sign In';
        btn.disabled = false;
      }
    }, 1200);
  });

  document.getElementById('google-btn').addEventListener('click', () => {
    alert('Google OAuth would be triggered here in a production app.');
  });
}

function initPasswordToggle(inputId, btnId) {
  const input = document.getElementById(inputId);
  const btn = document.getElementById(btnId);
  if (!input || !btn) return;
  btn.addEventListener('click', () => {
    if (input.type === 'password') { input.type = 'text'; btn.textContent = '🙈'; }
    else { input.type = 'password'; btn.textContent = '👁'; }
  });
}

function showError(id, msg) {
  const el = document.getElementById(id);
  if (el) el.textContent = msg;
}

function clearErrors() {
  document.querySelectorAll('.field-error').forEach(el => el.textContent = '');
  document.querySelectorAll('.form-group input').forEach(el => el.style.borderColor = '');
  const errDiv = document.getElementById('login-error');
  if (errDiv) errDiv.classList.add('hidden');
}
