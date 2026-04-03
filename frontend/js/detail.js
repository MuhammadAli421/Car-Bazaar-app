// Car detail page JS
async function loadCarDetail() {
  const params = new URLSearchParams(window.location.search);
  const id = params.get('id');
  const container = document.getElementById('detailPage');

  if (!id) { container.innerHTML = '<p>Car not found.</p>'; return; }

  try {
    const car = await apiFetch(`/cars/${id}`);
    document.title = `${car.title} - AutoBazaar`;

    const mainImg = car.images?.[0]?.image_url || null;
    const thumbs = car.images?.map((img, i) =>
      `<img class="gallery-thumb ${i === 0 ? 'active' : ''}" src="${img.image_url}" alt="Photo ${i+1}"
        onclick="switchImage(this, '${img.image_url}')"/>`
    ).join('') || '';

    container.innerHTML = `
      <div class="detail-grid">
        <div>
          <div class="gallery">
            ${mainImg
              ? `<img class="gallery-main" id="mainImg" src="${mainImg}" alt="${car.title}"/>`
              : `<div class="car-card-img-placeholder" style="height:420px;border-radius:10px"><i class="fas fa-car"></i></div>`
            }
            ${thumbs ? `<div class="gallery-thumbs">${thumbs}</div>` : ''}
          </div>

          <div class="detail-info">
            <h1>${car.title}</h1>
            <div class="detail-price">${formatPrice(car.price)}</div>

            <div class="specs-grid">
              <div class="spec-item"><div class="spec-label">Make</div><div class="spec-value">${car.make}</div></div>
              <div class="spec-item"><div class="spec-label">Model</div><div class="spec-value">${car.model}</div></div>
              <div class="spec-item"><div class="spec-label">Year</div><div class="spec-value">${car.year}</div></div>
              <div class="spec-item"><div class="spec-label">Mileage</div><div class="spec-value">${formatMileage(car.mileage)}</div></div>
              <div class="spec-item"><div class="spec-label">Fuel Type</div><div class="spec-value">${car.fuel_type || 'N/A'}</div></div>
              <div class="spec-item"><div class="spec-label">Transmission</div><div class="spec-value">${car.transmission || 'N/A'}</div></div>
              <div class="spec-item"><div class="spec-label">Body Type</div><div class="spec-value">${car.body_type || 'N/A'}</div></div>
              <div class="spec-item"><div class="spec-label">Color</div><div class="spec-value">${car.color || 'N/A'}</div></div>
              <div class="spec-item"><div class="spec-label">Condition</div><div class="spec-value">${car.condition}</div></div>
              <div class="spec-item"><div class="spec-label">City</div><div class="spec-value">${car.city || 'N/A'}</div></div>
            </div>

            ${car.description ? `
              <div class="detail-description">
                <h3>Description</h3>
                <p>${car.description}</p>
              </div>` : ''}
          </div>
        </div>

        <div>
          <div class="seller-card">
            <h3>Seller Information</h3>
            <div class="seller-info">
              <div class="seller-avatar"><i class="fas fa-user"></i></div>
              <div>
                <div class="seller-name">${car.seller_name}</div>
                <div class="seller-city"><i class="fas fa-map-marker-alt"></i> ${car.seller_city || 'N/A'}</div>
              </div>
            </div>
            ${car.seller_phone ? `
              <button class="contact-btn contact-phone" onclick="showPhone('${car.seller_phone}', this)">
                <i class="fas fa-phone"></i> Show Phone Number
              </button>` : ''}
            ${car.seller_email ? `
              <button class="contact-btn contact-email" onclick="window.location='mailto:${car.seller_email}'">
                <i class="fas fa-envelope"></i> Email Seller
              </button>` : ''}
            <button class="contact-btn" style="background:#f0f4f8;color:#333" onclick="toggleFavDetail(${car.id})" id="favDetailBtn">
              <i class="fas fa-heart"></i> Save to Favorites
            </button>
          </div>
        </div>
      </div>`;
  } catch (err) {
    container.innerHTML = `<div class="no-results"><i class="fas fa-exclamation-circle"></i><p>Car not found or removed.</p></div>`;
  }
}

function switchImage(thumb, src) {
  document.getElementById('mainImg').src = src;
  document.querySelectorAll('.gallery-thumb').forEach(t => t.classList.remove('active'));
  thumb.classList.add('active');
}

function showPhone(phone, btn) {
  btn.innerHTML = `<i class="fas fa-phone"></i> ${phone}`;
  btn.onclick = () => window.location = `tel:${phone}`;
}

async function toggleFavDetail(carId) {
  if (!Auth.isLoggedIn()) { window.location = 'auth.html'; return; }
  try {
    const res = await apiFetch('/auth/favorites/toggle', {
      method: 'POST',
      body: JSON.stringify({ car_id: carId })
    });
    const btn = document.getElementById('favDetailBtn');
    btn.innerHTML = res.favorited
      ? `<i class="fas fa-heart" style="color:var(--primary)"></i> Saved`
      : `<i class="fas fa-heart"></i> Save to Favorites`;
  } catch (err) { console.error(err); }
}

document.addEventListener('DOMContentLoaded', loadCarDetail);
