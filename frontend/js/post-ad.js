// Post Ad page JS
document.addEventListener('DOMContentLoaded', () => {
  if (!Auth.isLoggedIn()) {
    window.location = 'auth.html?redirect=post-ad.html';
    return;
  }

  // Image upload area click
  const uploadArea = document.getElementById('uploadArea');
  const imageInput = document.getElementById('imageInput');
  uploadArea.addEventListener('click', () => imageInput.click());

  // Drag and drop
  uploadArea.addEventListener('dragover', (e) => { e.preventDefault(); uploadArea.style.borderColor = 'var(--accent)'; });
  uploadArea.addEventListener('dragleave', () => uploadArea.style.borderColor = '');
  uploadArea.addEventListener('drop', (e) => {
    e.preventDefault();
    uploadArea.style.borderColor = '';
    handleFiles(e.dataTransfer.files);
  });

  imageInput.addEventListener('change', () => handleFiles(imageInput.files));

  // Form submit
  document.getElementById('postAdForm').addEventListener('submit', handlePostAd);
});

function handleFiles(files) {
  const previews = document.getElementById('imagePreviews');
  Array.from(files).forEach(file => {
    const reader = new FileReader();
    reader.onload = (e) => {
      const img = document.createElement('img');
      img.src = e.target.result;
      img.className = 'preview-img';
      previews.appendChild(img);
    };
    reader.readAsDataURL(file);
  });
}

async function handlePostAd(e) {
  e.preventDefault();
  const form = e.target;
  const errEl = document.getElementById('postAdError');
  const submitBtn = form.querySelector('button[type="submit"]');
  errEl.classList.add('hidden');
  submitBtn.disabled = true;
  submitBtn.textContent = 'Posting...';

  try {
    const formData = new FormData(form);
    const token = Auth.getToken();

    const res = await fetch(`${API}/cars`, {
      method: 'POST',
      headers: { 'Authorization': `Bearer ${token}` },
      body: formData
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.error || 'Failed to post ad');

    window.location = `detail.html?id=${data.id}`;
  } catch (err) {
    errEl.textContent = err.message;
    errEl.classList.remove('hidden');
    submitBtn.disabled = false;
    submitBtn.innerHTML = '<i class="fas fa-paper-plane"></i> Post Ad';
  }
}
