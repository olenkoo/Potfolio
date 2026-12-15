const grid = document.querySelector('#project-grid');

grid.innerHTML = projects.map((project, index) => `
  <article class="project-card ${index === 0 ? 'project-card--wide' : ''}">
    <a class="project-image-wrap" href="${project.href}" aria-label="${t(project.title)}">
      ${project.image ? `<img class="project-image" src="${asset(project.image)}" alt="${t(project.title)}" loading="lazy" />` : `<div class="project-image project-image--placeholder">${t('New work in progress')}</div>`}
      <span class="project-number">${String(index + 1).padStart(2, '0')}</span>
    </a>
    <div class="project-content">
      <p class="project-meta">${t(project.category)}</p>
      <h3>${t(project.title)}</h3>
      <p class="project-location">${t(project.location)}</p>
      <p class="project-description">${t(project.description)}</p>
      ${project.href !== '#' ? `<a class="text-link" href="${project.href}">${t(project.linkLabel)} <span aria-hidden="true">→</span></a>` : `<span class="text-link text-link--muted">${t(project.linkLabel)}</span>`}
    </div>
  </article>
`).join('');

document.querySelector('#year').textContent = new Date().getFullYear();
