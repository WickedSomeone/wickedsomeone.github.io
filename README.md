# Portfolio

Static site (no build) for GitHub Pages: https://wickedsomeone.github.io/

## Edit content
All content lives in `js/data.js`:
- **Add a skill:** add a string to a group's `items`, or add a new group object.
- **Add a project:** copy a block in `projects` and fill in problem / role / team / contributions / tech / outcome / links. Put a cover image in `assets/` and set `image`, or add multiple `{ src, alt }` entries to `gallery`.
- **Placeholders:** any text containing `[TODO ...]` is highlighted on the page. Replace these with confirmed details before sharing the portfolio.
- Links set to `""` are hidden; `"#TODO"` links should be replaced.

## Resume
`assets/Lance-Harrington-Resume.pdf` is linked from the site. Its printable source is `assets/Lance-Harrington-Resume.html`. The supplied project repositories are private; the portfolio labels them as such, while the itch.io pages and Iron Echoes videos provide public project references.

## Preview locally
`python -m http.server 8000` then open http://localhost:8000.
