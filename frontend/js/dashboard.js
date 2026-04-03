// Dashboard page JS
document.addEventListener('DOMContentLoaded', () => {
  if (!Auth.isLoggedIn()) {
    window.location = 'auth.html';
    return;
  }
  loadProfile();
  loadMyListings();
});

async function loadProfile() {
  try {
    const user = await apiFetch('/auth/profile');
    document.getElementById('profileName').textContent = user.name;
    document.getElementById('profileEmail').textContent = user.email;
    document.querySelector('#profileCity span').textContent = user.city || 'N/A';
    document.getElementById('userName').textContent = user.name;
  } catch (err) {
    console.error(err);
  }
}

async function loadMyListings() {
  const container = document.getElementById('myListings');
  try {
    const cars = await apiFetch('/cars/my-listings');
    if (!cars.length) {
      container.innerHTML = `<div class="no-results"><i class="fas fa-car"></i><p>No listings yet. <a href="post-ad.html">Post your first ad!</a></p></div>`;
      return;
    }
    container.innerHTML = cars.map(car => buildCarCard(car, true)).join('');
  } catch (err) {
    container.innerHTML = `<div class="no-results"><p>Failed to load listings.</p></div>`;
  }
}

async function loadFavorites() {
  const container = document.getElementById('myFavorites');
  try {
    const cars = await apiFetch('/auth/favorites');
    if (!cars.length) {
      container.innerHTML = `<div class="no-results"><i class="fas fa-heart"></i><p>No saved cars yet.</p></div>`;
      return;
    }
    container.innerHTML = cars.map(car => buildCarCard(car)).join('');
  } catch (err) {
    container.innerHTML = `<div class="no-results"><p>Failed to load favorites.</p></div>`;
  }
}

function switchDashTab(tab, el) {
  document.querySelectorAll('.dash-tab').forEach(t => t.classList.add('hidden'));
  document.querySelectorAll('.dash-link').forEach(l => l.classList.remove('active'));
  document.getElementById(`tab-${tab}`).classList.remove('hidden');
  el.classList.add('active');

  if (tab === 'favorites') loadFavorites();
}

async function deleteListing(id, e) {
  e.stopPropagation();
  if (!confirm('Delete this listing?')) return;
  try {
    await apiFetch(`/cars/${id}`, { method: 'DELETE' });
    loadMyListings();
  } catch (err) {
    alert('Failed to delete: ' + err.message);
  }
}
