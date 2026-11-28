# Portfolio

Static site (no build) for GitHub Pages: https://wickedsomeone.github.io/

## Edit content
All content lives in `js/data.js`:
- **Add a skill:** add a string to a group's `items`, or add a new group object.
- **Add a project:** copy a block in `projects` and fill in problem / role / tech / outcome / links. Put screenshots in `assets/` and set `image`.
- **Placeholders:** any text containing `[TODO ...]` is highlighted on the page. Search for `TODO` in `js/data.js` and `index.html` (name in meta tags / JSON-LD, og:image) to find them all.
- Links set to `""` are hidden; `"#TODO"` links should be replaced.

## Preview locally
`python -m http.server 8000` then open http://localhost:8000
