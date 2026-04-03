// Listing page JS
let currentPage = 1;
const LIMIT = 12;

function getFilters() {
  return {
    make: document.getElementById('filterMake').value,
    model: document.getElementById('filterModel').value,
    year_min: document.getElementById('filterYearMin').value,
    year_max: document.getElementById('filterYearMax').value,
    price_min: document.getElementById('filterPriceMin').value,
    price_max: document.getElementById('filterPriceMax').value,
    city: document.getElementById('filterCity').value,
    fuel_type: document.getElementById('filterFuel').value,
    transmission: document.getElementById('filterTransmission').value,
    condition: document.getElementById('filterCondition').value,
    sort: document.getElementById('sortSelect').value,
    page: currentPage,
    limit: LIMIT
  };
}

async function loadCars() {
  const container = document.getElementById('carsList');
  container.innerHTML = `<div class="loading-spinner"><i class="fas fa-spinner fa-spin"></i> Loading...</div>`;

  try {
    const filters = getFilters();
    const params = new URLSearchParams(Object.entries(filters).filter(([, v]) => v));
    const data = await apiFetch(`/cars?${params}`);

    document.getElementById('resultsCount').textContent = `${data.total} cars found`;
    document.getElementById('resultsTitle').textContent =
      filters.make ? `${filters.make} Cars` : 'All Cars';

    if (!data.cars.length) {
      container.innerHTML = `<div class="no-results"><i class="fas fa-search"></i><p>No cars match your filters.</p></div>`;
      document.getElementById('pagination').innerHTML = '';
      return;
    }

    container.innerHTML = data.cars.map(car => buildCarCard(car)).join('');
    renderPagination(data.total);
  } catch (err) {
    container.innerHTML = `<div class="no-results"><p>Failed to load cars. Is the server running?</p></div>`;
  }
}

function renderPagination(total) {
  const totalPages = Math.ceil(total / LIMIT);
  const pag = document.getElementById('pagination');
  if (totalPages <= 1) { pag.innerHTML = ''; return; }

  let html = '';
  if (currentPage > 1) html += `<button class="page-btn" onclick="goToPage(${currentPage - 1})">‹ Prev</button>`;
  for (let i = 1; i <= totalPages; i++) {
    html += `<button class="page-btn ${i === currentPage ? 'active' : ''}" onclick="goToPage(${i})">${i}</button>`;
  }
  if (currentPage < totalPages) html += `<button class="page-btn" onclick="goToPage(${currentPage + 1})">Next ›</button>`;
  pag.innerHTML = html;
}

function goToPage(page) {
  currentPage = page;
  loadCars();
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function applyFilters() {
  currentPage = 1;
  loadCars();
}

function clearFilters() {
  document.getElementById('filterMake').value = '';
  document.getElementById('filterModel').value = '';
  document.getElementById('filterYearMin').value = '';
  document.getElementById('filterYearMax').value = '';
  document.getElementById('filterPriceMin').value = '';
  document.getElementById('filterPriceMax').value = '';
  document.getElementById('filterCity').value = '';
  document.getElementById('filterFuel').value = '';
  document.getElementById('filterTransmission').value = '';
  document.getElementById('filterCondition').value = '';
  applyFilters();
}

// Load URL params into filters
function loadFromURL() {
  const params = new URLSearchParams(window.location.search);
  if (params.get('make')) document.getElementById('filterMake').value = params.get('make');
  if (params.get('city')) document.getElementById('filterCity').value = params.get('city');
  if (params.get('price_max')) document.getElementById('filterPriceMax').value = params.get('price_max');
}

document.addEventListener('DOMContentLoaded', () => {
  loadFromURL();
  loadCars();
});
