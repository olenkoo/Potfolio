# Olena Konoval portfolio

A static portfolio site ready for GitHub Pages. No installation or build step is needed. Open `index.html` in a browser to preview it.

## Publish with GitHub Pages

1. Create a GitHub repository and upload this folder.
2. In the repository, open **Settings → Pages**.
3. Under **Build and deployment**, choose **Deploy from a branch**, then select `main` and `/ (root)`.
4. Save. GitHub will show your live portfolio address after it finishes publishing.

## Folder structure

```
index.html, *.html   pages (kept at the root so URLs stay short)
css/styles.css       all styling
js/                  shared page code (rendering, image viewer)
data/                the files you edit to add or change projects
assets/
  permit-drawings/   permit project images and PDFs
  urban-design/      central-square/, shopping-centre/, playground/
  landscapes/        one folder per landscape project
  documents/         CV
```

## How the content is organised

Pages are generated from small data files, so you rarely edit the HTML.

| Page | Data file | Rendered by |
| --- | --- | --- |
| `index.html` (home collections) | `data/projects.js` | `js/script.js` |
| `permit-drawings.html` | `data/permit-projects.js` | `js/project-page.js` |
| `urban-design.html` | `data/urban-projects.js` | `js/project-page.js` |
| `playground.html` | `data/urban-projects.js` | `js/playground.js` |
| `happy-mall.html` | `data/shopping-study.js` | `js/case-study.js` |
| `central-city-square.html` (Zlata Plaza) | `data/square-study.js` | `js/case-study.js` |
| `landscape-design.html`, `landscape-project.html` | `data/landscape-projects.js` | `js/project-page.js`, `js/landscape-project.js` |

## Add a project

1. Put a landscape image in the matching `assets/` folder and, if applicable, a PDF next to it.
2. Open the data file for the page it belongs on (see above) and copy one project block.
3. Update its title, category, location, description and image. Then add one of:
   - `document`: a PDF link (opens in a new tab)
   - `href`: a link to a case-study or gallery page
4. For a new case study, copy `happy-mall.html` and its `data/*-study.js` file.

Compress images before uploading (about 1600 px wide is plenty); this makes the site much faster for visitors.
