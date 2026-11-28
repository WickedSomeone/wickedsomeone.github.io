# Portfolio

Static site (no build) for GitHub Pages: https://wickedsomeone.github.io/

## Edit content
All content lives in `js/data.js`:
- **Add a skill:** add a string to a group's `items`, or add a new group object.
- **Add a project:** copy a block in `projects` and fill in problem / role / tech / outcome / links. Put screenshots in `assets/` and set `image`.
- **Placeholders:** any text containing `[TODO ...]` is highlighted on the page. Replace these with confirmed details before sharing the portfolio.
- Links set to `""` are hidden; `"#TODO"` links should be replaced.

## Resume
`assets/Lance-Harrington-Resume.pdf` is linked from the site. Its printable source is `assets/Lance-Harrington-Resume.html`. Confirm the marked project ownership, dates, and role focus before sending it. Several linked GitHub repositories are private; publish them or replace them with public code samples before applying.

## Preview locally
`python -m http.server 8000` then open http://localhost:8000.
