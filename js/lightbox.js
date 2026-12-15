// Full-page image viewer for every `.gallery-thumb` button (data-index points into `images`).
function setupLightbox(images, title) {
  const lightbox = document.createElement('div');
  lightbox.className = 'lightbox';
  lightbox.hidden = true;
  lightbox.innerHTML = `<button type="button" class="lightbox-close" aria-label="${t('Close')}">×</button><button type="button" class="lightbox-nav lightbox-prev" aria-label="${t('Previous image')}">‹</button><img alt=""><button type="button" class="lightbox-nav lightbox-next" aria-label="${t('Next image')}">›</button><p class="lightbox-count"></p>`;
  document.body.append(lightbox);
  const lightboxImage = lightbox.querySelector('img');
  let current = 0;
  const show = (index) => {
    current = (index + images.length) % images.length;
    lightboxImage.src = asset(images[current]);
    lightboxImage.alt = `${t(title)}: ${t('visualisation')} ${current + 1}`;
    lightbox.querySelector('.lightbox-count').textContent = `${current + 1} / ${images.length}`;
  };
  const close = () => { lightbox.hidden = true; document.body.style.overflow = ''; };
  document.querySelectorAll('.gallery-thumb').forEach((thumb) => thumb.addEventListener('click', () => { show(Number(thumb.dataset.index)); lightbox.hidden = false; document.body.style.overflow = 'hidden'; }));
  lightbox.querySelector('.lightbox-prev').addEventListener('click', () => show(current - 1));
  lightbox.querySelector('.lightbox-next').addEventListener('click', () => show(current + 1));
  lightbox.querySelector('.lightbox-close').addEventListener('click', close);
  lightbox.addEventListener('click', (event) => { if (event.target === lightbox) close(); });
  document.addEventListener('keydown', (event) => {
    if (lightbox.hidden) return;
    if (event.key === 'Escape') close();
    if (event.key === 'ArrowLeft') show(current - 1);
    if (event.key === 'ArrowRight') show(current + 1);
  });
  let touchStartX = 0;
  lightbox.addEventListener('touchstart', (event) => { touchStartX = event.changedTouches[0].clientX; }, { passive: true });
  lightbox.addEventListener('touchend', (event) => { const distance = event.changedTouches[0].clientX - touchStartX; if (Math.abs(distance) > 50) show(current + (distance < 0 ? 1 : -1)); });
}
