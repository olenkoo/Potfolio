const grid = document.querySelector('#project-grid');
grid.innerHTML = projects.map((project, index) => `
  <article class="project-card ${index === 0 ? 'project-card--wide' : ''}">
    ${project.href ? `<a class="project-image-wrap" href="${project.href}" aria-label="${t(project.title)}">` : `<a class="project-image-wrap" href="${asset(project.document)}" target="_blank" rel="noopener" aria-label="${t(project.title)}">`}<img class="project-image" src="${asset(project.image)}" alt="${t(project.title)}" loading="lazy"><span class="project-number">${String(index + 1).padStart(2, '0')}</span></a>
    <div class="project-content"><p class="project-meta">${t(project.category)}</p><h3>${t(project.title)}</h3><p class="project-location">${t(project.location)}</p><p class="project-description">${t(project.description)}</p>${project.href ? `<a class="text-link" href="${project.href}">${t(project.linkLabel || 'View case study')} <span>→</span></a>` : `<a class="text-link" href="${asset(project.document)}" target="_blank" rel="noopener">${t('View project PDF')} <span>↗</span></a>`}</div>
  </article>`).join('');
document.querySelector('#year').textContent = new Date().getFullYear();
