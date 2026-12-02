# CLAUDE.md

Personal links page in Hebrew (`lang="he"`, `dir="rtl"`). Run with `npm start` (uses `serve`).

## Rules

- **Plain files only.** HTML, CSS and vanilla JavaScript (ES modules). No framework, no build step, no new npm packages.
- **Relative paths only** (`./style.css`, `./src/app.js`, `./data/links.js`). Never start a path with `/`: the site is published under a sub-path on GitHub Pages.
- **Data only through `getLinks()`.** Links live in `src/data/links.js` (mock data). All other code must read links by calling the async `getLinks()`, never by importing `mockLinks` directly, so it can later be replaced by a server call backed by a database.
- All styles go in `style.css`. The main color is the CSS variable `--accent`; keep both the light and dark themes and the mobile layout working.
- Keep the visible "נתוני דמה" label next to the page title while the data is mock.
