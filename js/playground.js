const playground = projects.find((project) => project.gallery);
document.querySelector('#playground').innerHTML = `
  <header class="case-hero"><p class="eyebrow">${t(playground.category)}</p><h1>${t(playground.title)}</h1><p>${t(playground.description)}</p></header>
  <section class="landscape-block"><div class="landscape-gallery">${playground.gallery.map((image, index) => `<button type="button" class="gallery-thumb" data-index="${index}"><img src="${asset(image)}" alt="${t(playground.title)}: ${t('view')} ${index + 1}" loading="lazy"></button>`).join('')}</div></section>
  <section class="landscape-block"><a class="text-link" href="urban-design.html">${t('← All urban design projects')}</a></section>`;
document.querySelector('#year').textContent = new Date().getFullYear();
setupLightbox(playground.gallery, playground.title);
