# הקישורים שלי

A personal links page in Hebrew (RTL), built with plain HTML, CSS and JavaScript. No framework and no build step.

## Running locally

```bash
npm install   # first time only, installs the `serve` dev dependency
npm start     # serves the folder, usually at http://localhost:3000
```

Open the address `serve` prints. You need a server because `src/app.js` is an ES module, and browsers do not load modules from `file://`.

## Files

- `index.html`: the page
- `style.css`: styles; the main color is `--accent`, with light and dark themes
- `src/app.js`: cards, search (the matching text is highlighted), category filters, copy buttons, dark mode switch
- `src/data/links.js`: **mock data**. `getLinks()` returns a fixed array; in a real app it would fetch from a server backed by a database.

## Deployment

All paths are relative, so the folder can be published as-is to GitHub Pages under a sub-path (e.g. `https://<user>.github.io/my-links/`).
