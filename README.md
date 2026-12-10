# Olena Konoval portfolio

A static portfolio site ready for GitHub Pages. No installation or build step is needed. Open `index.html` in a browser to preview it.

## Publish with GitHub Pages

1. Create a GitHub repository and upload this folder.
2. In the repository, open **Settings → Pages**.
3. Under **Build and deployment**, choose **Deploy from a branch**, then select `main` and `/ (root)`.
4. Save. GitHub will show your live portfolio address after it finishes publishing.

## How the content is organised

Pages are generated from small data files, so you rarely edit the HTML.

| Page | Data file | Rendered by |
| --- | --- | --- |
| `index.html` (home collections) | `projects.js` | `script.js` |
| `permit-drawings.html` | `permit-projects.js` | `project-page.js` |
| `urban-design.html` | `urban-projects.js` | `project-page.js` |
| `happy-mall.html` | `shopping-study.js` | `case-study.js` |
| `central-city-square.html` (Zlata Plaza) | `square-study.js` | `case-study.js` |

## Add a project

1. Put a landscape image in `assets/projects/` (or `assets/projects/permit-drawings/`) and, if applicable, a PDF in `assets/documents/`.
2. Open the data file for the page it belongs on (see above) and copy one project block.
3. Update its title, category, location, description and image. Then add one of:
   - `document`: a PDF link (opens in a new tab)
   - `gallery`: a list of images (opens in a pop-up)
   - `href`: a link to a case-study page
4. For a new case study, copy `happy-mall.html` and its `*-study.js` file.

Compress images before uploading (about 1600 px wide is plenty); this makes the site much faster for visitors.
