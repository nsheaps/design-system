/**
 * Demo page script. Bundled to demo.bundle.js (IIFE) so index.html opens from a file.
 * Token names are read from tokens.css at build time, so the page always shows every token.
 */
import tokensCss from '../src/tokens.css' with { type: 'text' };
import {
  applyTheme,
  bindBubbles,
  bindMenu,
  bindMessages,
  bindTaskPreviews,
  bindSettingsDialog,
  bindSlider,
  bindSwitch,
  bindTabs,
  createChoiceList,
  type ChoiceItem,
  type ChoiceListHandle,
  initToasts,
  showToast,
  showUpdateToast,
  type SliderOptions,
  createIcon,
  type IconName,
  icons,
  setVoiceLevel,
  type Theme,
  type ToastType,
} from '../src/js/index';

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

function fillPanel(panel: HTMLElement, template: HTMLTemplateElement): void {
  const prefix = `${panel.dataset.panel}-`;
  const frag = template.content.cloneNode(true) as DocumentFragment;
  frag.querySelectorAll('*').forEach((el) => {
    for (const attr of ['id', 'aria-controls', 'aria-labelledby', 'aria-describedby']) {
      const val = el.getAttribute(attr);
      if (val) el.setAttribute(attr, val.replace(/X-/g, prefix));
    }
  });
  frag.querySelectorAll<HTMLElement>('[data-tokens]').forEach((box) => {
    names.filter((n) => group(n) === box.dataset.tokens).forEach((n) => box.append(tokenEl(n)));
  });
  panel.append(frag);

  panel.querySelectorAll<HTMLElement>('.ds-switch').forEach((s) => bindSwitch(s));
  panel.querySelectorAll<HTMLElement>('.ds-tabs').forEach((t) => bindTabs(t));
  panel.querySelectorAll<HTMLElement>('[data-icon]').forEach((slot) => {
    slot.replaceWith(createIcon(slot.dataset.icon as IconName));
  });
  panel.querySelectorAll<HTMLElement>('[data-demo-level]').forEach((c) => {
    setVoiceLevel(c, Number(c.dataset.demoLevel));
  });
  bindBubbles(panel);
  panel.querySelectorAll<HTMLElement>('[data-icons]').forEach((box) => {
    for (const name of Object.keys(icons) as IconName[]) {
      const row = document.createElement('div');
      row.className = 'demo-token';
      const code = document.createElement('code');
      code.textContent = name;
      row.append(createIcon(name), code);
      box.append(row);
    }
  });
  panel.querySelectorAll<HTMLElement>('[data-menu-trigger]').forEach((trigger) => {
    const menu = panel.querySelector<HTMLElement>(`#${trigger.getAttribute('aria-controls')}`);
    if (menu)
      bindMenu(trigger, menu, {
        onSelect: (item) => showToast(`Chose ${item.textContent?.trim()}`),
      });
  });
  panel
    .querySelectorAll<HTMLElement>('[data-toast]')
    .forEach((b) =>
      b.addEventListener('click', () =>
        showToast(`This is a ${b.dataset.toast} toast`, { type: b.dataset.toast as ToastType }),
      ),
    );
  panel.querySelectorAll<HTMLElement>('[data-demo-chat]').forEach((chat) => bindMessages(chat));
  const demoTasks: Record<string, [string, string]> = {
    '12': ['Put the guide online', 'in progress · docs'],
    '13': ['Check the links on the first page', 'soon · docs'],
    '14': ['Switch for push to talk', 'in progress · still being added'],
  };
  panel.querySelectorAll<HTMLElement>('[data-demo-tasks]').forEach((box) =>
    bindTaskPreviews(box, {
      render: (id, card) => {
        const t = demoTasks[id];
        if (!t) return false;
        const title = document.createElement('p');
        title.className = 'ds-task-preview-title';
        title.textContent = `#${id} ${t[0]}`;
        const meta = document.createElement('p');
        meta.className = 'ds-task-preview-meta';
        meta.textContent = t[1];
        card.append(title, meta);
      },
    }),
  );
  const sliderFormats: Record<string, SliderOptions> = {
    speed: { format: (v) => `${v.toFixed(1)} ×`, valueText: (v) => `${v.toFixed(1)} times` },
    steps: { format: (v) => `${v} of 5` },
    seconds: { format: (v) => `${v.toFixed(1)} s`, valueText: (v) => `${v} seconds` },
  };
  panel.querySelectorAll<HTMLElement>('[data-demo-slider]').forEach((s) =>
    bindSlider(s, {
      ...sliderFormats[s.dataset.demoSlider ?? ''],
      onChange: (v) => showToast(`Set to ${v}`, { type: 'success' }),
    }),
  );
  panel.querySelectorAll<HTMLElement>('[data-demo-choice]').forEach((box) => {
    const list = createChoiceList({
      label: 'Voice of docs',
      value: 'imogen',
      items: demoVoices(),
      onChoose: (v) => showToast(`Chose ${v}`, { type: 'success' }),
      onHear: (v) => {
        list.setPlaying(v);
        window.setTimeout(() => list.setPlaying(null), 2000);
      },
      onStopHearing: () => list.setPlaying(null),
      onInstall: (v) => fakeInstall(list, v),
      onStop: (v) => list.update(v, { state: 'missing', progress: 0 }),
    });
    box.append(list.el);
  });
  panel
    .querySelectorAll<HTMLElement>('[data-update-toast]')
    .forEach((b) => b.addEventListener('click', () => showUpdateToast('1.2.3')));
}

function demoVoices(): ChoiceItem[] {
  const phonon = ['Zoey', 'Arthur', 'Beatrice', 'Cyrus', 'Delphine', 'Edmund', 'Florence'];
  return [
    { value: 'imogen', name: 'Imogen', detail: 'English (UK) · Phonon', isDefault: true },
    {
      value: 'daniel',
      name: 'Daniel',
      detail: 'English (UK) · voice of the Mac',
      hasSample: false,
    },
    {
      value: 'karen',
      name: 'Karen',
      detail: 'English (Australia) · voice of the Mac',
      state: 'unavailable',
      reason: 'Not on this Mac',
      hasSample: false,
    },
    {
      value: 'long',
      name: 'Bartholomew-Maximilian, the voice with a rather long name',
      detail: 'English (US) · Phonon',
      state: 'failed',
      error: 'the line broke off',
      size: '312 MB',
      source: 'ollama.com',
      licence: 'Apache 2.0',
    },
    ...phonon.map((n): ChoiceItem => ({
      value: n.toLowerCase(),
      name: n,
      detail: 'English (US) · Phonon',
      state: 'missing',
      size: '312 MB',
      source: 'ollama.com, github.com',
      licence: 'Apache 2.0, MIT',
    })),
  ];
}

function fakeInstall(list: ChoiceListHandle, value: string): void {
  let p = 0;
  list.update(value, { state: 'installing', progress: 0 });
  const timer = window.setInterval(() => {
    p += 0.2;
    if (
      list.el.querySelector(`[data-value="${value}"]`)?.getAttribute('data-state') !== 'installing'
    ) {
      window.clearInterval(timer); // stopped
    } else if (p >= 1) {
      window.clearInterval(timer);
      list.update(value, { state: 'ready' });
      list.setValue(value);
    } else list.update(value, { progress: p });
  }, 1000);
}

function main(): void {
  initToasts();
  const template = document.getElementById('parts') as HTMLTemplateElement;
  document.querySelectorAll<HTMLElement>('[data-panel]').forEach((p) => fillPanel(p, template));

  document
    .querySelectorAll<HTMLElement>('[data-theme-set]')
    .forEach((b) => b.addEventListener('click', () => applyTheme(b.dataset.themeSet as Theme)));

  const dialog = document.getElementById('settings') as HTMLDialogElement;
  const settings = bindSettingsDialog(dialog);
  dialog.querySelectorAll<HTMLElement>('.ds-switch').forEach((s) => bindSwitch(s));
  document.getElementById('open-settings')?.addEventListener('click', settings.open);
}

main();
