const allImages = caseStudy.sections.flatMap((section) => section.images);
const article = document.querySelector('#case-study');
article.innerHTML = `
  <header class="case-hero"><p class="eyebrow">${t(caseStudy.label)}</p><h1>${t(caseStudy.title)}</h1><p>${t(caseStudy.subtitle)}</p></header>
  ${caseStudy.sections.map((section, index) => `
    <section class="case-section ${index % 2 ? 'case-section--reverse' : ''}">
      <div class="case-copy"><p class="eyebrow">${String(index + 1).padStart(2, '0')}</p><h2>${t(section.title)}</h2><p>${t(section.copy)}</p></div>
      <div class="case-images">${section.images.map((image, imageIndex) => `<button type="button" class="gallery-thumb" data-index="${allImages.indexOf(image)}"><img src="${asset(image)}" alt="${t(caseStudy.title)}: ${t(section.title)}, ${t('photo')} ${imageIndex + 1}" loading="lazy"></button>`).join('')}</div>
    </section>`).join('')}`;
document.querySelector('#year').textContent = new Date().getFullYear();
setupLightbox(allImages, caseStudy.title);
