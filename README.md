# Lance Harrington Portfolio

Static portfolio site for GitHub Pages: https://wickedsomeone.github.io/

## Files

- `index.html` contains the portfolio content and project case studies.
- `styles.css` contains the responsive editorial layout and visual styles.
- `script.js` adds project filters, accessible case-study dialogs, and click-to-load video. Native project disclosures remain available without JavaScript.
- `assets/projects/` contains optimized screenshots captured from the project folders.
- `tools/create-rig-graphic.ps1` regenerates the hero's conceptual CharacterRig pipeline GIF and still image using Windows PowerShell and WPF: `powershell -NoProfile -File .\tools\create-rig-graphic.ps1`.
- `assets/Lance-Harrington-Resume.pdf` and `assets/favicon.svg` are existing site assets.
- `resume/index.html` is the résumé source. Regenerate the PDF with `google-chrome --headless=new --no-pdf-header-footer --print-to-pdf=assets/Lance-Harrington-Resume.pdf file://$PWD/resume/index.html`.
- `resume/interclypse/` contains the tailored résumé and cover letter sources for the Interclypse application; their PDFs are in `assets/`. Regenerate them from the repository root with Chrome:
  - `google-chrome --headless=new --no-pdf-header-footer --print-to-pdf=assets/Lance-Harrington-Resume-Interclypse.pdf file://$PWD/resume/interclypse/index.html`
  - `google-chrome --headless=new --no-pdf-header-footer --print-to-pdf=assets/Lance-Harrington-Cover-Letter-Interclypse.pdf file://$PWD/resume/interclypse/cover-letter.html`

The site has no build step or external runtime dependencies. Manrope and DM Mono load from Google Fonts; the page and project content remain static HTML.

## Preview locally

Run `python -m http.server 8000` from this directory, then open http://localhost:8000/.

GitHub Pages serves the site from the repository root on the `main` branch.

