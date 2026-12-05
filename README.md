# Resume Studio

A static Markdown resume editor based on [ufrshubham/resume-markdown](https://github.com/ufrshubham/resume-markdown). Try it at [animeasian.github.io/resume-markdown](https://animeasian.github.io/resume-markdown/).

- Replace the sample in **Edit resume**. Use the formatting shortcuts or open **Markdown help**. On phones, switch between **Edit resume** and **Live preview**.
- Open **Theme** to choose a preset or adjust fonts, spacing, and colors. Your text and theme are saved in this browser.
- Use **Download** for a Markdown backup or a styled HTML copy. Choose **Print / PDF**, then **Save as PDF** in your browser's print dialog.

## Run locally

No build step is needed. In the project directory, run `python3 -m http.server 8000`, then visit `http://localhost:8000/`. The sample and HTML export styles are loaded as static files.

The sample is in `assets/assets/base_resume.md`. `editor.css` styles the workspace, `resume.css` styles the preview and exports, and `editor.js` handles editing, themes, and exports. The `vendor/` directory contains Marked 18.4.0 and DOMPurify 3.5.1 with their licenses.

GitHub Pages publishes from the root of the `gh-pages` branch.
