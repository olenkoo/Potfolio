const landscape = landscapes.find((item) => item.slug === new URLSearchParams(location.search).get('p')) || landscapes[0];
document.title = `${t(landscape.title)} - Olena Konoval`;
document.querySelector('#landscape').innerHTML = `
  <header class="case-hero"><p class="eyebrow">${t('Landscape design / Private garden')}</p><h1>${t(landscape.title)}</h1><p>${t(landscape.description)}</p></header>
  ${landscape.video ? `<section class="landscape-block"><h2>${t('Walkthrough')}</h2><video controls preload="metadata" poster="${asset(landscape.images[0])}" src="${asset(landscape.video)}"></video></section>` : ''}
  <section class="landscape-block"><h2>${t('Visualisations')}</h2><div class="landscape-gallery">${landscape.images.map((image, index) => `<button type="button" class="gallery-thumb" data-index="${index}"><img src="${asset(image)}" alt="${t(landscape.title)}: ${t('visualisation')} ${index + 1}" loading="lazy"></button>`).join('')}</div></section>
  <section class="landscape-block"><h2>${t('Technical drawings')}</h2><ul class="drawing-list">${landscape.drawings.map((drawing) => `<li><a href="${asset(drawing.file)}" target="_blank" rel="noopener"><span>${t('Sheet')} ${drawing.sheet}</span>${t(drawing.title)}<span aria-hidden="true">↗</span></a></li>`).join('')}</ul></section>
  <section class="landscape-block"><a class="text-link" href="landscape-design.html">${t('← All landscape projects')}</a></section>`;
document.querySelector('#year').textContent = new Date().getFullYear();

setupLightbox(landscape.images, landscape.title);
