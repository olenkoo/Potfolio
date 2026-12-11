const landscape = landscapes.find((item) => item.slug === new URLSearchParams(location.search).get('p')) || landscapes[0];
document.title = `${landscape.title} - Olena Konoval`;
document.querySelector('#landscape').innerHTML = `
  <header class="case-hero"><p class="eyebrow">Landscape design / Private garden</p><h1>${landscape.title}</h1><p>${landscape.description}</p></header>
  ${landscape.video ? `<section class="landscape-block"><h2>Walkthrough</h2><video controls preload="metadata" poster="${landscape.images[0]}" src="${landscape.video}"></video></section>` : ''}
  <section class="landscape-block"><h2>Visualisations</h2><div class="landscape-gallery">${landscape.images.map((image, index) => `<button type="button" class="gallery-thumb" data-index="${index}"><img src="${image}" alt="${landscape.title}: visualisation ${index + 1}" loading="lazy"></button>`).join('')}</div></section>
  <section class="landscape-block"><h2>Technical drawings</h2><ul class="drawing-list">${landscape.drawings.map((drawing) => `<li><a href="${drawing.file}" target="_blank" rel="noopener"><span>Sheet ${drawing.sheet}</span>${drawing.title}<span aria-hidden="true">↗</span></a></li>`).join('')}</ul></section>
  <section class="landscape-block"><a class="text-link" href="landscape-design.html">← All landscape projects</a></section>`;
document.querySelector('#year').textContent = new Date().getFullYear();

setupLightbox(landscape.images, landscape.title);
