const API = 'http://localhost:3001/api';

// Auth helpers
const Auth = {
  getToken: () => localStorage.getItem('token'),
  getUser: () => JSON.parse(localStorage.getItem('user') || 'null'),
  isLoggedIn: () => !!localStorage.getItem('token'),
  save: (user, token) => {
    localStorage.setItem('token', token);
    localStorage.setItem('user', JSON.stringify(user));
  },
  clear: () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
  }
};

// API fetch wrapper
async function apiFetch(endpoint, options = {}) {
  const token = Auth.getToken();
  const headers = { 'Content-Type': 'application/json', ...options.headers };
  if (token) headers['Authorization'] = `Bearer ${token}`;
  if (options.body instanceof FormData) delete headers['Content-Type'];

  const res = await fetch(`${API}${endpoint}`, { ...options, headers });
  const data = await res.json();
  if (!res.ok) throw new Error(data.error || 'Request failed');
  return data;
}

// Format price in PKR
function formatPrice(price) {
  const num = parseFloat(price);
  if (num >= 10000000) return `PKR ${(num / 10000000).toFixed(1)} Crore`;
  if (num >= 100000) return `PKR ${(num / 100000).toFixed(1)} Lakh`;
  return `PKR ${num.toLocaleString()}`;
}

// Format mileage
function formatMileage(km) {
  if (!km) return 'N/A';
  return `${parseInt(km).toLocaleString()} km`;
}

// Build car card HTML
function buildCarCard(car, showDelete = false) {
  const img = car.primary_image
    ? `<img class="car-card-img" src="${car.primary_image}" alt="${car.title}" loading="lazy"/>`
    : `<div class="car-card-img-placeholder"><i class="fas fa-car"></i></div>`;

  const badge = car.condition === 'new'
    ? `<span class="badge-new">New</span>`
    : `<span class="badge-used">Used</span>`;

  const deleteBtn = showDelete
    ? `<button class="btn-fav" onclick="deleteListing(${car.id}, event)" title="Delete"><i class="fas fa-trash"></i></button>`
    : `<button class="btn-fav" id="fav-${car.id}" onclick="toggleFav(${car.id}, event)" title="Save"><i class="fas fa-heart"></i></button>`;

  return `
    <div class="car-card" onclick="window.location='detail.html?id=${car.id}'">
      ${img}
      <div class="car-card-body">
        <div class="car-card-title">${car.title} ${badge}</div>
        <div class="car-price">${formatPrice(car.price)}</div>
        <div class="car-meta">
          <span class="car-tag"><i class="fas fa-calendar"></i> ${car.year}</span>
          ${car.mileage ? `<span class="car-tag"><i class="fas fa-tachometer-alt"></i> ${formatMileage(car.mileage)}</span>` : ''}
          ${car.fuel_type ? `<span class="car-tag"><i class="fas fa-gas-pump"></i> ${car.fuel_type}</span>` : ''}
          ${car.transmission ? `<span class="car-tag"><i class="fas fa-cog"></i> ${car.transmission}</span>` : ''}
        </div>
        <div class="car-location"><i class="fas fa-map-marker-alt"></i> ${car.city || 'N/A'}</div>
      </div>
      <div class="car-card-actions">
        ${deleteBtn}
        <button class="btn-view" onclick="window.location='detail.html?id=${car.id}'">View Details</button>
      </div>
    </div>`;
}

// Toggle favorite
async function toggleFav(carId, e) {
  e.stopPropagation();
  if (!Auth.isLoggedIn()) { window.location = 'auth.html'; return; }
  try {
    const res = await apiFetch('/auth/favorites/toggle', {
      method: 'POST',
      body: JSON.stringify({ car_id: carId })
    });
    const btn = document.getElementById(`fav-${carId}`);
    if (btn) btn.classList.toggle('active', res.favorited);
  } catch (err) {
    console.error(err);
  }
}

// Init navbar auth state
function initNavbar() {
  const authButtons = document.getElementById('authButtons');
  const userMenu = document.getElementById('userMenu');
  const userNameEl = document.getElementById('userName');
  const logoutBtn = document.getElementById('logoutBtn');

  if (Auth.isLoggedIn()) {
    if (authButtons) authButtons.classList.add('hidden');
    if (userMenu) {
      userMenu.classList.remove('hidden');
      const user = Auth.getUser();
      if (userNameEl && user) userNameEl.textContent = user.name;
    }
  }

  if (logoutBtn) {
    logoutBtn.addEventListener('click', (e) => {
      e.preventDefault();
      Auth.clear();
      window.location = 'index.html';
    });
  }
}

document.addEventListener('DOMContentLoaded', initNavbar);
