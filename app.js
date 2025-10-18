const API = {
  breeds: 'https://dog.ceo/api/breeds/list/all',
  randomN: (n) => `https://dog.ceo/api/breeds/image/random/${n}`,
  byBreedN: (breed, n) => `https://dog.ceo/api/breed/${breed}/images/random/${n}`,
};

const els = {
  breedSelect: document.getElementById('breedSelect'),
  countInput: document.getElementById('countInput'),
  byBreedBtn: document.getElementById('byBreedBtn'),
  randomBtn: document.getElementById('randomBtn'),
  gallery: document.getElementById('gallery'),
  status: document.getElementById('status'),
};

function setStatus(msg) {
  els.status.textContent = msg ?? '';
}

function card(src) {
  const div = document.createElement('div');
  div.className = 'card';
  const img = document.createElement('img');
  img.loading = 'lazy';
  img.alt = 'Dog image';
  img.src = src;
  div.appendChild(img);
  return div;
}

async function fetchJSON(url) {
  const res = await fetch(url);
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  return res.json();
}

async function loadBreeds() {
  try {
    setStatus('Cargando razas...');
    const data = await fetchJSON(API.breeds);
    const breeds = Object.keys(data.message);
    breeds.sort().forEach((b) => {
      const opt = document.createElement('option');
      opt.value = b;
      opt.textContent = b;
      els.breedSelect.appendChild(opt);
    });
    setStatus('Listo.');
  } catch (e) {
    setStatus('No se pudieron cargar las razas.');
    console.error(e);
  }
}

async function showImages(url) {
  try {
    setStatus('Cargando imágenes...');
    const data = await fetchJSON(url);
    els.gallery.innerHTML = '';
    const images = Array.isArray(data.message) ? data.message : [data.message];
    images.forEach((src) => els.gallery.appendChild(card(src)));
    setStatus(`Se mostraron ${images.length} imágenes.`);
  } catch (e) {
    setStatus('Error cargando imágenes.');
    console.error(e);
  }
}

els.byBreedBtn.addEventListener('click', () => {
  const breed = els.breedSelect.value;
  const n = Math.max(1, Math.min(50, Number(els.countInput.value) || 6));
  if (!breed) return setStatus('Elegí una raza.');
  showImages(API.byBreedN(breed, n));
});

els.randomBtn.addEventListener('click', () => {
  const n = Math.max(1, Math.min(50, Number(els.countInput.value) || 6));
  showImages(API.randomN(n));
});

loadBreeds();
