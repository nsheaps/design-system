/**
 * Demo page script. Bundled to demo.bundle.js (IIFE) so index.html opens from a file.
 * Token names are read from tokens.css at build time, so the page always shows every token.
 */
import tokensCss from '../src/tokens.css' with { type: 'text' };
import {
  applyTheme,
  bindMenu,
  bindSettingsDialog,
  bindSwitch,
  bindTabs,
  initToasts,
  showToast,
  showUpdateToast,
  type SettingsDialogHandle,
  type Theme,
  type ToastType,
} from '../src/js/index';
import { buildStories } from './stories';

const names = Array.from(
  new Set(Array.from(tokensCss.matchAll(/(--ds-[\w-]+)\s*:/g), (m) => m[1] as string)),
);

function group(name: string): string {
  if (name.startsWith('--ds-color-')) return 'color';
  if (name.startsWith('--ds-space-')) return 'space';
  if (/^--ds-(font|text|weight|leading|tracking)-/.test(name)) return 'type';
  if (/^--ds-(radius|shadow)-/.test(name)) return 'shape';
  return 'other';
}

function tokenEl(name: string): HTMLElement {
  const row = document.createElement('div');
  row.className = 'demo-token';
  const code = document.createElement('code');
  code.textContent = name;
  const kind = group(name);
  let sample: HTMLElement | null = document.createElement('span');
  const v = `var(${name})`;
  if (kind === 'color') {
    sample.className = 'demo-swatch';
    sample.style.background = v;
  } else if (kind === 'space') {
    sample.className = 'demo-bar';
    sample.style.width = v;
  } else if (kind === 'shape') {
    sample.className = 'demo-shape';
    if (name.includes('radius')) sample.style.borderRadius = v;
    else sample.style.boxShadow = v;
  } else if (kind === 'type') {
    sample.textContent = 'Aa';
    if (name.includes('font-')) sample.style.fontFamily = v;
    else if (name.includes('text-')) sample.style.fontSize = v;
    else if (name.includes('weight-')) sample.style.fontWeight = v;
    else if (name.includes('leading-')) sample.style.lineHeight = v;
    else sample.style.letterSpacing = v;
  } else {
    sample = null;
  }
  if (sample) row.append(sample);
  row.append(code);
  return row;
}

function bindParts(root: HTMLElement): void {
  root.querySelectorAll<HTMLElement>('[data-tokens]').forEach((box) => {
    names.filter((n) => group(n) === box.dataset.tokens).forEach((n) => box.append(tokenEl(n)));
  });
  root.querySelectorAll<HTMLElement>('.ds-switch').forEach((s) => bindSwitch(s));
  root.querySelectorAll<HTMLElement>('.ds-tabs').forEach((t) => bindTabs(t));
  root.querySelectorAll<HTMLElement>('[data-menu-trigger]').forEach((trigger) => {
    const menu = root.querySelector<HTMLElement>(`#${trigger.getAttribute('aria-controls')}`);
    if (menu)
      bindMenu(trigger, menu, {
        onSelect: (item) => showToast(`Chose ${item.textContent?.trim()}`),
      });
  });
  root
    .querySelectorAll<HTMLElement>('[data-toast]')
    .forEach((b) =>
      b.addEventListener('click', () =>
        showToast(`This is a ${b.dataset.toast} toast`, { type: b.dataset.toast as ToastType }),
      ),
    );
  root
    .querySelectorAll<HTMLElement>('[data-update-toast]')
    .forEach((b) => b.addEventListener('click', () => showUpdateToast('1.2.3')));
  root
    .querySelectorAll<HTMLElement>('[data-theme-set]')
    .forEach((b) => b.addEventListener('click', () => applyTheme(b.dataset.themeSet as Theme)));
  root
    .querySelectorAll<HTMLElement>('[data-open-settings]')
    .forEach((b) => b.addEventListener('click', () => settings?.open()));
}

let settings: SettingsDialogHandle | undefined;

async function copy(text: string, what: string): Promise<void> {
  try {
    await navigator.clipboard.writeText(text);
    showToast(`${what} copied`, { type: 'success' });
  } catch {
    // No clipboard (e.g. the page opened from a file): say where to copy from instead.
    const how =
      what === 'Link' ? `The link is ${text}` : `Select the ${what} box and copy it by hand.`;
    showToast(`Could not copy. ${how}`, {
      type: 'warning',
    });
  }
}

function main(): void {
  initToasts();
  const dialog = document.getElementById('settings') as HTMLDialogElement;
  settings = bindSettingsDialog(dialog);
  dialog.querySelectorAll<HTMLElement>('.ds-switch').forEach((s) => bindSwitch(s));
  bindParts(document.querySelector<HTMLElement>('.demo-header')!);

  buildStories(
    document.getElementById('parts') as HTMLTemplateElement,
    document.getElementById('parts-nav')!,
    document.getElementById('stories')!,
    {
      fill: bindParts,
      copy: (text, what) => void copy(text, what),
      link: (id) => `${location.href.split('#')[0]}#${id}`,
    },
  );
  // The stories are built after load, so the browser's own jump to #part missed them.
  const target = location.hash && document.getElementById(location.hash.slice(1));
  if (target) target.scrollIntoView();
}

main();
