// 1. Navbar berubah warna saat halaman di-scroll
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  if (window.scrollY > 50) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }
});

// 2. Mobile Menu Toggle
const menuToggle = document.getElementById('menuToggle');
const navLinks = document.getElementById('navLinks');
menuToggle.addEventListener('click', () => {
  navLinks.classList.toggle('open');
});
navLinks.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('open');
  });
});

// 3. Hero Slider
const slides = document.querySelectorAll('.hero-slide');
const dotsContainer = document.getElementById('heroDots');
const prevBtn = document.getElementById('heroPrev');
const nextBtn = document.getElementById('heroNext');
let currentSlide = 0;

slides.forEach((_, idx) => {
  const dot = document.createElement('button');
  dot.classList.add('hero-dot');
  if (idx === 0) dot.classList.add('active');
  dot.setAttribute('aria-label', `Slide ${idx + 1}`);
  dot.addEventListener('click', () => goToSlide(idx));
  dotsContainer.appendChild(dot);
});

const dots = document.querySelectorAll('.hero-dot');

function goToSlide(index) {
  slides[currentSlide].classList.remove('active');
  dots[currentSlide].classList.remove('active');
  currentSlide = (index + slides.length) % slides.length;
  slides[currentSlide].classList.add('active');
  dots[currentSlide].classList.add('active');
}

prevBtn.addEventListener('click', () => goToSlide(currentSlide - 1));
nextBtn.addEventListener('click', () => goToSlide(currentSlide + 1));

setInterval(() => goToSlide(currentSlide + 1), 6000);

// 4. Filter Kategori Portofolio
const filterBtns = document.querySelectorAll('.filter-btn');
const storyCards = document.querySelectorAll('.story-card');

function applyFilter(category) {
  filterBtns.forEach((btn) => {
    btn.classList.toggle('active', btn.dataset.category === category);
  });
  storyCards.forEach((card) => {
    if (category === 'all' || card.dataset.category === category) {
      card.classList.remove('hidden');
    } else {
      card.classList.add('hidden');
    }
  });
}

filterBtns.forEach((btn) => {
  btn.addEventListener('click', () => applyFilter(btn.dataset.category));
});

// 5. Lightbox Multi-Foto Berurutan (01, 02, ... s.d. count)
const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightboxImg');
const lightboxClose = document.getElementById('lightboxClose');
const lightboxPrev = document.getElementById('lightboxPrev');
const lightboxNext = document.getElementById('lightboxNext');
const lightboxCounter = document.getElementById('lightboxCounter');

let activeGallery = [];
let activePhotoIndex = 0;

function buildNumberedGallery(card) {
  const folder = (card.dataset.folder || '').replace(/\/+$/, '');
  const count = Math.max(1, Number(card.dataset.count) || 20);
  const ext = (card.dataset.ext || 'jpg').replace(/^\./, '');

  if (folder) {
    const list = [];
    for (let i = 1; i <= count; i++) {
      const num = String(i).padStart(2, '0');
      list.push(`${folder}/${num}.${ext}`);
    }
    return list;
  }

  return Array.from(card.querySelectorAll('.lightbox-trigger')).map((el) => el.getAttribute('src'));
}

function setLightboxImageAt(index) {
  if (!activeGallery.length) return;
  activePhotoIndex = (index + activeGallery.length) % activeGallery.length;
  const src = activeGallery[activePhotoIndex];
  lightboxImg.src = src;
  lightboxImg.alt = `Foto ${activePhotoIndex + 1} dari ${activeGallery.length}`;
  lightboxCounter.textContent = `${activePhotoIndex + 1} / ${activeGallery.length}`;
}

// Jika nomor file tertentu belum ada di folder (misal baru sampai 13 dari 20), lewati otomatis
lightboxImg.addEventListener('error', () => {
  if (!activeGallery.length || activeGallery.length <= 1) return;
  activeGallery.splice(activePhotoIndex, 1);
  if (activeGallery.length) {
    setLightboxImageAt(activePhotoIndex);
  }
});

function openCardGallery(card, startIndex = 0) {
  activeGallery = buildNumberedGallery(card);
  const safeIndex = Math.max(0, Math.min(startIndex, activeGallery.length - 1));
  setLightboxImageAt(safeIndex);
  lightbox.classList.add('open');
  lightbox.setAttribute('aria-hidden', 'false');
}

document.querySelectorAll('.story-card').forEach((card) => {
  card.querySelectorAll('.lightbox-trigger').forEach((img, idx) => {
    img.addEventListener('click', () => {
      const customIdx = Number(img.dataset.index);
      openCardGallery(card, Number.isNaN(customIdx) ? idx : customIdx);
    });
  });

  const openBtn = card.querySelector('.open-gallery-btn');
  if (openBtn) {
    openBtn.addEventListener('click', () => openCardGallery(card, 0));
  }
});

function closeLightbox() {
  lightbox.classList.remove('open');
  lightbox.setAttribute('aria-hidden', 'true');
  lightboxImg.src = '';
  activeGallery = [];
}

lightboxPrev.addEventListener('click', (e) => {
  e.stopPropagation();
  setLightboxImageAt(activePhotoIndex - 1);
});

lightboxNext.addEventListener('click', (e) => {
  e.stopPropagation();
  setLightboxImageAt(activePhotoIndex + 1);
});

lightboxClose.addEventListener('click', closeLightbox);
lightbox.addEventListener('click', (e) => {
  if (e.target === lightbox) closeLightbox();
});
document.addEventListener('keydown', (e) => {
  if (!lightbox.classList.contains('open')) return;
  if (e.key === 'Escape') closeLightbox();
  if (e.key === 'ArrowRight') setLightboxImageAt(activePhotoIndex + 1);
  if (e.key === 'ArrowLeft') setLightboxImageAt(activePhotoIndex - 1);
});