# Editable Markdown Resume

This is a self-contained, client-side resume editor built on top of the [ufrshubham/resume-markdown](https://github.com/ufrshubham/resume-markdown) repo.

It makes **two things editable**:

1. **Resume format** — the resume content is plain Markdown. Edit it in the left panel and the live preview updates instantly. Changes auto-save to your browser's local storage.
2. **Theme** — colors, fonts, font size, spacing, compact mode, and dark mode are all adjustable from the Theme panel, with live presets (Modern, Classic, Minimal, Dark, Creative).

## What changed

- Replaced the compiled-only `index.html` (the original repo only contained built Flutter web output with no Dart source) with a standalone HTML/JS editor.
- Kept the default resume content in `assets/assets/base_resume.md` (unchanged) and embedded it as the fallback default.
- No build step required — open `index.html` directly or serve it with any static server. It deploys on GitHub Pages (`gh-pages`) as-is.

## How to use

Open `index.html`:

| Panel | What you can edit |
|-------|-------------------|
| **Resume Format (Markdown)** | The Markdown source. Use `##` for section headings, `###` for roles, `-` for bullets, and `---` between sections. |
| **Theme** | Preset theme, background/surface/text colors, primary & accent colors, font family & size, section-rule color, compact spacing, dark mode. |
| **Footer** | Download `.md`, download self-contained `.html`, Print / PDF, or reset to default. |

### Keyboard shortcuts
- `Ctrl/Cmd + S` — save to browser storage
- `Ctrl/Cmd + P` — print / save as PDF
- `Ctrl/Cmd + Shift + E` — open/close theme panel

## Files

- `index.html` — the editable editor + preview + theme controls (single file, no build step)
- `assets/assets/base_resume.md` — default resume Markdown content (untouched)
- `README.md` — this file

## Deploy

Push the `index.html` (and static assets) to the `gh-pages` branch:

```bash
git add index.html README.md
git commit -m "add editable resume format and theme"
git push origin gh-pages
```

Then your resume is live at `https://<user>.github.io/resume-markdown/`.
