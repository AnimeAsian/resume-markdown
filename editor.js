'use strict';

const editor = document.querySelector('#editor');
const workspace = document.querySelector('#workspace');
const preview = document.querySelector('#resume');
const status = document.querySelector('#status');
const themePanel = document.querySelector('#theme-panel');
const themeToggle = document.querySelector('#theme-toggle');
const presetSelect = document.querySelector('#preset');
const fontSelect = document.querySelector('#font');
const fontSize = document.querySelector('#font-size');
const compact = document.querySelector('#compact');
const colors = [...document.querySelectorAll('[data-color]')];
const viewButtons = [...document.querySelectorAll('[data-view][aria-pressed]')];
const expand = document.querySelector('#expand-preview');
const resetResume = document.querySelector('#reset-resume');

const presets = {
  modern: {
    bg: '#edf1f7', surface: '#ffffff', text: '#1f2937', muted: '#526070',
    primary: '#204caa', accent: '#2862c9', border: '#d6dfea', rule: '#204caa',
    font: 'system', fontSize: 14, compact: 0, onePage: 0
  },
  classic: {
    bg: '#efede8', surface: '#fffdf8', text: '#27231f', muted: '#62574d',
    primary: '#664532', accent: '#664532', border: '#dfd5c8', rule: '#664532',
    font: 'Merriweather', fontSize: 14, compact: 0, onePage: 0
  },
  minimal: {
    bg: '#eff1f3', surface: '#ffffff', text: '#242b34', muted: '#535c67',
    primary: '#374151', accent: '#535c67', border: '#dbdfe4', rule: '#dbdfe4',
    font: 'system', fontSize: 14, compact: 1, onePage: 0
  },
  dark: {
    bg: '#182232', surface: '#222e40', text: '#f1f5f9', muted: '#b7c4d7',
    primary: '#a8cdff', accent: '#78dce5', border: '#526780', rule: '#78dce5',
    font: 'system', fontSize: 14, compact: 0, onePage: 0
  },
  creative: {
    bg: '#f8eaf1', surface: '#ffffff', text: '#38233a', muted: '#674c67',
    primary: '#8b2465', accent: '#a83177', border: '#ead2e1', rule: '#a83177',
    font: 'system', fontSize: 14, compact: 0, onePage: 0
  }
};

const fonts = {
  system: ['system-ui, sans-serif'],
  Inter: ['Inter, system-ui, sans-serif', 'Inter:wght@400;600;700'],
  Roboto: ['Roboto, system-ui, sans-serif', 'Roboto:wght@400;700'],
  Merriweather: ['Merriweather, Georgia, serif', 'Merriweather:wght@400;700'],
  'Playfair Display': ['"Playfair Display", Georgia, serif', 'Playfair+Display:wght@400;700'],
  'Source Code Pro': ['"Source Code Pro", ui-monospace, monospace', 'Source+Code+Pro:wght@400;700']
};

const colorProperties = {
  surface: '--paper', text: '--ink', muted: '--muted-ink', primary: '--primary',
  accent: '--accent', border: '--divider', rule: '--rule'
};

presets.onePage = { ...presets.modern, onePage: 1, compact: 1, fontSize: 13 };

function readStorage(key) {
  try {
    return localStorage.getItem(key);
  } catch {
    return null;
  }
}

function readTheme() {
  const result = { ...presets.modern };
  try {
    const saved = JSON.parse(readStorage('resume_theme'));
    if (!saved) return result;
    for (const { dataset: { color } } of colors) {
      if (/^#[a-f\d]{6}$/i.test(saved[color])) result[color] = saved[color];
    }
    if (Object.hasOwn(fonts, saved.font)) result.font = saved.font;
    if (Number.isInteger(saved.fontSize) && saved.fontSize >= 10 && saved.fontSize <= 20) {
      result.fontSize = saved.fontSize;
    }
    result.compact = Number(saved.compact === 1);
    result.onePage = Number(saved.onePage === 1);
  } catch {
    // A malformed saved theme should not stop the editor from opening.
  }
  return result;
}

let theme = readTheme();
let sample;
const fontLink = document.createElement('link');
fontLink.rel = 'stylesheet';

function applyTheme() {
  const [fontStack, googleFont] = fonts[theme.font];
  for (const [key, property] of Object.entries(colorProperties)) {
    preview.style.setProperty(property, theme[key]);
  }
  preview.style.setProperty('--resume-font', fontStack);
  preview.style.setProperty('--resume-size', `${theme.fontSize}px`);
  preview.dataset.compact = String(Boolean(theme.compact));
  preview.dataset.onePage = String(Boolean(theme.onePage));
  workspace.style.setProperty('--preview-bg', theme.bg);

  if (googleFont) {
    const href = `https://fonts.googleapis.com/css2?family=${googleFont}&display=swap`;
    if (fontLink.href !== href) fontLink.href = href;
    if (!fontLink.isConnected) document.head.append(fontLink);
  } else {
    fontLink.remove();
  }

  presetSelect.value = Object.keys(presets).find(name =>
    Object.keys(presets[name]).every(key => presets[name][key] === theme[key])
  ) ?? 'custom';
  fontSelect.value = theme.font;
  fontSize.value = theme.fontSize;
  document.querySelector('#font-size-value').value = `${theme.fontSize} px`;
  compact.checked = Boolean(theme.compact);
  for (const input of colors) input.value = theme[input.dataset.color];
}

function saveTheme() {
  applyTheme();
  try {
    localStorage.setItem('resume_theme', JSON.stringify(theme));
  } catch {
    status.textContent = 'Theme could not be saved on this device';
  }
}

presetSelect.addEventListener('change', () => {
  theme = { ...presets[presetSelect.value] };
  saveTheme();
});
fontSelect.addEventListener('change', () => {
  theme.font = fontSelect.value;
  saveTheme();
});
fontSize.addEventListener('input', () => {
  theme.fontSize = fontSize.valueAsNumber;
  saveTheme();
});
compact.addEventListener('change', () => {
  theme.compact = Number(compact.checked);
  if (!theme.compact) theme.onePage = 0;
  saveTheme();
});
for (const input of colors) {
  input.addEventListener('input', () => {
    theme[input.dataset.color] = input.value;
    saveTheme();
  });
}
document.querySelector('#reset-theme').addEventListener('click', () => {
  theme = { ...presets.modern };
  saveTheme();
});

function setView(view) {
  workspace.dataset.view = view;
  for (const button of viewButtons) {
    button.setAttribute('aria-pressed', String(button.dataset.view === view));
  }
}

for (const button of viewButtons) {
  button.addEventListener('click', () => setView(button.dataset.view));
}
expand.addEventListener('click', () => {
  const expanded = workspace.dataset.expanded !== 'true';
  workspace.dataset.expanded = String(expanded);
  expand.setAttribute('aria-pressed', String(expanded));
  expand.textContent = expanded ? 'Back to editor' : 'Expand';
});

themeToggle.addEventListener('click', () => {
  if (themePanel.open) {
    themePanel.close();
  } else {
    if (matchMedia('(max-width: 799px)').matches) setView('preview');
    themePanel.show();
    themeToggle.setAttribute('aria-expanded', 'true');
  }
});
document.querySelector('#theme-close').addEventListener('click', () => themePanel.close());
themePanel.addEventListener('close', () => {
  themeToggle.setAttribute('aria-expanded', 'false');
  themeToggle.focus();
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && themePanel.open) themePanel.close();
  if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 's') {
    event.preventDefault();
    if (!editor.disabled) saveResume();
  }
});

function renderResume() {
  const hasContent = Boolean(editor.value.trim());
  preview.hidden = !hasContent;
  document.querySelector('#empty-preview').hidden = hasContent;
  if (window.marked && window.DOMPurify) {
    const parsed = window.marked.parse(editor.value, { breaks: true, gfm: true });
    preview.replaceChildren(window.DOMPurify.sanitize(parsed, {
      USE_PROFILES: { html: true },
      FORBID_ATTR: ['class', 'id', 'style'],
      FORBID_TAGS: ['style', 'form', 'button', 'select', 'textarea'],
      RETURN_DOM_FRAGMENT: true
    }));
  } else {
    const text = document.createElement('pre');
    text.textContent = editor.value;
    preview.replaceChildren(text);
  }
}

function saveResume() {
  try {
    localStorage.setItem('resume_markdown', editor.value);
    status.textContent = 'Saved on this device';
  } catch {
    status.textContent = 'Could not save on this device';
  }
}

function updateResume() {
  renderResume();
  saveResume();
}

editor.addEventListener('input', updateResume);
const snippets = {
  section: '## New section\n\nAdd your details here.\n\n',
  experience: '### Job title | Company\n*Month Year – Month Year*\n\n- Describe an achievement and its impact.\n\n',
  bullet: '- Describe an achievement.\n',
  divider: '---\n\n'
};
for (const button of document.querySelectorAll('[data-insert]')) {
  button.addEventListener('click', () => {
    if (editor.disabled) return;
    const start = editor.selectionStart;
    const end = editor.selectionEnd;
    const type = button.dataset.insert;
    const needsLine = start > 0 && editor.value[start - 1] !== '\n';
    const prefix = type === 'bullet' ? '\n' : '\n\n';
    editor.setRangeText((needsLine ? prefix : '') + snippets[type], start, end, 'end');
    editor.focus();
    updateResume();
  });
}
document.querySelector('#word-wrap').addEventListener('click', event => {
  const wrap = editor.wrap === 'off';
  editor.wrap = wrap ? 'soft' : 'off';
  event.currentTarget.setAttribute('aria-pressed', String(wrap));
});
resetResume.addEventListener('click', () => {
  if (!window.confirm('Replace your current resume with the sample?')) return;
  editor.value = sample;
  updateResume();
  editor.focus();
});

function download(content, type, filename) {
  const url = URL.createObjectURL(new Blob([content], { type }));
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  link.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

const downloadMenu = document.querySelector('.download-menu');
document.querySelector('#download-md').addEventListener('click', () => {
  downloadMenu.open = false;
  download(editor.value, 'text/markdown;charset=utf-8', 'resume.md');
});
document.querySelector('#download-html').addEventListener('click', async () => {
  downloadMenu.open = false;
  try {
    const response = await fetch('resume.css');
    if (!response.ok) throw new Error('Resume stylesheet unavailable');
    const css = await response.text();
    const resume = preview.cloneNode(true);
    resume.hidden = false;
    resume.removeAttribute('id');
    download(`<!doctype html>
<html lang="en">
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Resume</title>
${fontLink.isConnected ? fontLink.outerHTML : ''}
<style>body { margin: 1rem; background: ${theme.bg}; }
@media print { body { margin: 0; background: white; } }
${css}</style>
<body>${resume.outerHTML}</body>
</html>`, 'text/html;charset=utf-8', 'resume.html');
  } catch {
    status.textContent = 'Could not download HTML. Try again.';
  }
});
document.querySelector('.app-header').addEventListener('focusout', event => {
  if (downloadMenu.contains(event.target) && !downloadMenu.contains(event.relatedTarget)) {
    downloadMenu.open = false;
  }
});
window.addEventListener('beforeprint', () => {
  delete preview.dataset.printFit;
  preview.style.removeProperty('--print-size');
  if (preview.hidden) return;

  const measure = preview.cloneNode(true);
  measure.removeAttribute('id');
  measure.classList.add('print-measure');
  measure.setAttribute('aria-hidden', 'true');
  document.body.append(measure);

  // At 12 mm margins, use A4's narrower width and Letter's shorter height.
  // Leave a little room for rounding differences in browser print layout.
  const maxHeight = 253 * 96 / 25.4;
  if (measure.getBoundingClientRect().height > maxHeight) {
    measure.dataset.onePage = 'true';
    const minimum = Math.min(theme.fontSize, 12.5);
    for (let size = theme.fontSize; ; size = Math.max(minimum, size - .5)) {
      measure.style.setProperty('--resume-size', `${size}px`);
      if (measure.getBoundingClientRect().height <= maxHeight) {
        preview.style.setProperty('--print-size', `${size}px`);
        preview.dataset.printFit = 'true';
        break;
      }
      if (size === minimum) break;
    }
  }
  measure.remove();
});
window.addEventListener('afterprint', () => {
  delete preview.dataset.printFit;
  preview.style.removeProperty('--print-size');
});
document.querySelector('#print').addEventListener('click', async () => {
  await document.fonts.ready;
  window.print();
});

async function start() {
  applyTheme();
  const saved = readStorage('resume_markdown');
  if (saved !== null) {
    editor.value = saved;
    editor.disabled = false;
    status.textContent = 'Saved on this device';
    renderResume();
  }
  try {
    const response = await fetch('assets/assets/base_resume.md');
    if (!response.ok) throw new Error('Sample unavailable');
    sample = await response.text();
    resetResume.disabled = false;
    if (editor.disabled) {
      editor.value = sample;
      status.textContent = 'Edits save on this device';
    }
  } catch {
    if (editor.disabled) status.textContent = 'Sample unavailable. You can still start writing.';
  }
  editor.disabled = false;
  renderResume();
}

start();
