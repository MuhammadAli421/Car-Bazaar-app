// Homepage JS
async function loadFeaturedCars() {
  const container = document.getElementById('featuredCars');
  try {
    const cars = await apiFetch('/cars/featured');
    if (!cars.length) {
      container.innerHTML = `<div class="no-results"><i class="fas fa-car"></i><p>No listings yet. Be the first to post!</p></div>`;
      return;
    }
    container.innerHTML = cars.map(car => buildCarCard(car)).join('');
    document.getElementById('totalCars').textContent = cars.length + '+';
  } catch (err) {
    container.innerHTML = `<div class="no-results"><p>Failed to load listings.</p></div>`;
  }
}

function heroSearch() {
  const make = document.getElementById('heroMake').value;
  const city = document.getElementById('heroCity').value;
  const maxPrice = document.getElementById('heroMaxPrice').value;
  const params = new URLSearchParams();
  if (make) params.set('make', make);
  if (city) params.set('city', city);
  if (maxPrice) params.set('price_max', maxPrice);
  window.location = `listing.html?${params.toString()}`;
}

function filterByMake(make) {
  window.location = `listing.html?make=${make}`;
}

document.addEventListener('DOMContentLoaded', loadFeaturedCars);
