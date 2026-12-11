const landscape = landscapes.find((item) => item.slug === new URLSearchParams(location.search).get('p')) || landscapes[0];
document.title = `${landscape.title} - Olena Konoval`;
document.querySelector('#landscape').innerHTML = `
  <header class="case-hero"><p class="eyebrow">Landscape design / Private garden</p><h1>${landscape.title}</h1><p>${landscape.description}</p></header>
  ${landscape.video ? `<section class="landscape-block"><h2>Walkthrough</h2><video controls preload="metadata" poster="${landscape.images[0]}" src="${landscape.video}"></video></section>` : ''}
  <section class="landscape-block"><h2>Visualisations</h2><div class="landscape-gallery">${landscape.images.map((image, index) => `<button type="button" class="gallery-thumb" data-index="${index}"><img src="${image}" alt="${landscape.title}: visualisation ${index + 1}" loading="lazy"></button>`).join('')}</div></section>
  <section class="landscape-block"><h2>Technical drawings</h2><ul class="drawing-list">${landscape.drawings.map((drawing) => `<li><a href="${drawing.file}" target="_blank" rel="noopener"><span>Sheet ${drawing.sheet}</span>${drawing.title}<span aria-hidden="true">↗</span></a></li>`).join('')}</ul></section>
  <section class="landscape-block"><a class="text-link" href="landscape-design.html">← All landscape projects</a></section>`;
document.querySelector('#year').textContent = new Date().getFullYear();

const lightbox = document.createElement('div');
lightbox.className = 'lightbox';
lightbox.hidden = true;
lightbox.innerHTML = '<button type="button" class="lightbox-close" aria-label="Close">×</button><button type="button" class="lightbox-nav lightbox-prev" aria-label="Previous image">‹</button><img alt=""><button type="button" class="lightbox-nav lightbox-next" aria-label="Next image">›</button><p class="lightbox-count"></p>';
document.body.append(lightbox);
const lightboxImage = lightbox.querySelector('img');
let current = 0;
const show = (index) => {
  current = (index + landscape.images.length) % landscape.images.length;
  lightboxImage.src = landscape.images[current];
  lightboxImage.alt = `${landscape.title}: visualisation ${current + 1}`;
  lightbox.querySelector('.lightbox-count').textContent = `${current + 1} / ${landscape.images.length}`;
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
