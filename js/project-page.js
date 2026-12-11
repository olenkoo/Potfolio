const grid = document.querySelector('#project-grid');
grid.innerHTML = projects.map((project, index) => `
  <article class="project-card ${index === 0 ? 'project-card--wide' : ''}">
    ${project.href ? `<a class="project-image-wrap" href="${project.href}" aria-label="${project.title}">` : `<a class="project-image-wrap" href="${project.document}" target="_blank" rel="noopener" aria-label="${project.title}">`}<img class="project-image" src="${project.image}" alt="${project.title}" loading="lazy"><span class="project-number">${String(index + 1).padStart(2, '0')}</span></a>
    <div class="project-content"><p class="project-meta">${project.category}</p><h3>${project.title}</h3><p class="project-location">${project.location}</p><p class="project-description">${project.description}</p>${project.href ? `<a class="text-link" href="${project.href}">${project.linkLabel || 'View case study'} <span>→</span></a>` : `<a class="text-link" href="${project.document}" target="_blank" rel="noopener">View project PDF <span>↗</span></a>`}</div>
  </article>`).join('');
document.querySelector('#year').textContent = new Date().getFullYear();
