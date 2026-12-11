const playground = projects.find((project) => project.gallery);
document.querySelector('#playground').innerHTML = `
  <header class="case-hero"><p class="eyebrow">${playground.category}</p><h1>${playground.title}</h1><p>${playground.description}</p></header>
  <section class="landscape-block"><div class="landscape-gallery">${playground.gallery.map((image, index) => `<button type="button" class="gallery-thumb" data-index="${index}"><img src="${image}" alt="${playground.title}: view ${index + 1}" loading="lazy"></button>`).join('')}</div></section>
  <section class="landscape-block"><a class="text-link" href="urban-design.html">← All urban design projects</a></section>`;
document.querySelector('#year').textContent = new Date().getFullYear();
setupLightbox(playground.gallery, playground.title);
