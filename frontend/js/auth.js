// Auth page JS
function switchTab(tab) {
  document.getElementById('loginForm').classList.toggle('hidden', tab !== 'login');
  document.getElementById('registerForm').classList.toggle('hidden', tab !== 'register');
  document.getElementById('loginTab').classList.toggle('active', tab === 'login');
  document.getElementById('registerTab').classList.toggle('active', tab === 'register');
}

async function handleLogin(e) {
  e.preventDefault();
  const form = e.target;
  const errEl = document.getElementById('loginError');
  errEl.classList.add('hidden');

  try {
    const data = await apiFetch('/auth/login', {
      method: 'POST',
      body: JSON.stringify({
        email: form.email.value,
        password: form.password.value
      })
    });
    Auth.save(data.user, data.token);
    const redirect = new URLSearchParams(window.location.search).get('redirect') || 'index.html';
    window.location = redirect;
  } catch (err) {
    errEl.textContent = err.message;
    errEl.classList.remove('hidden');
  }
}

async function handleRegister(e) {
  e.preventDefault();
  const form = e.target;
  const errEl = document.getElementById('registerError');
  errEl.classList.add('hidden');

  try {
    const data = await apiFetch('/auth/register', {
      method: 'POST',
      body: JSON.stringify({
        name: form.name.value,
        email: form.email.value,
        password: form.password.value,
        phone: form.phone.value,
        city: form.city.value
      })
    });
    Auth.save(data.user, data.token);
    window.location = 'index.html';
  } catch (err) {
    errEl.textContent = err.message;
    errEl.classList.remove('hidden');
  }
}

// Auto-switch tab from URL param
document.addEventListener('DOMContentLoaded', () => {
  if (Auth.isLoggedIn()) { window.location = 'index.html'; return; }
  const mode = new URLSearchParams(window.location.search).get('mode');
  if (mode === 'register') switchTab('register');
});
