/**
 * Choice list: pick one item from a list where each row can have its own "hear an example"
 * button and can be missing, installing, failed or not available. New (not in Cept), for
 * the call page's voice settings (agent-workspace wishes 135 and 257, voices-plan.md).
 *
 * Built from native radios in a <fieldset>, so the browser gives one Tab stop, arrow keys,
 * the radio role and the group name. Choosing a missing (or failed) row doesn't choose it:
 * it opens a question in that row (size, source, licence, "Install", "Not now"), and the
 * current choice stays. Only the "hear" button of the focused row is in the Tab order, so
 * 50 rows don't mean 50 Tab stops. With many rows a search field filters them.
 * As with any radio group, arrow keys choose as they move: onChoose fires for each ready row
 * passed, so save or switch lazily (e.g. debounce) if that is costly.
 *
 * On a phone, use the native <select class="ds-select"> with a separate "Hear this voice"
 * button instead (see README); this list is for wider screens.
 */
export type ChoiceState = 'ready' | 'missing' | 'installing' | 'failed' | 'unavailable';

export interface ChoiceItem {
  value: string;
  name: string;
  /** One line about it, e.g. "English (UK) · Phonon". */
  detail?: string;
  state?: ChoiceState;
  /** Download size as words, e.g. "312 MB". */
  size?: string;
  source?: string;
  licence?: string;
  /** Why it can't be chosen (state "unavailable"), e.g. "Not on this Mac". */
  reason?: string;
  /** False: no example to hear; the row says so. */
  hasSample?: boolean;
  /** 0..1 while installing. */
  progress?: number;
  /** Why installing failed. */
  error?: string;
  isDefault?: boolean;
}

export interface ChoiceTexts {
  hear: (name: string) => string;
  stopInstalling: (name: string) => string;
  installed: (name: string) => string;
  noSample: string;
  notInstalled: (size?: string) => string;
  installing: (percent: number) => string;
  failed: (error?: string) => string;
  question: (item: ChoiceItem) => string;
  install: string;
  notNow: string;
  stop: string;
  tryAgain: string;
  isDefault: string;
  filter: string;
  shown: (shown: number, all: number) => string;
}

export interface ChoiceListOptions {
  /** Name of the group, shown as its legend, e.g. "Voice of docs". */
  label: string;
  items: ChoiceItem[];
  value?: string;
  /** Show the search field from this many rows on. Default 8. */
  filterFrom?: number;
  /** A ready row became the choice. */
  onChoose?: (value: string) => void;
  /** Start playing this row's example; call setPlaying() when it plays and ends. */
  onHear?: (value: string) => void;
  onStopHearing?: (value: string) => void;
  /** "Install" in the question. Update the row to "installing" when it has started. */
  onInstall?: (value: string) => void;
  /** "Stop" while installing. */
  onStop?: (value: string) => void;
  texts?: Partial<ChoiceTexts>;
}

export interface ChoiceListHandle {
  el: HTMLElement;
  value(): string | undefined;
  /** Choose without firing onChoose (e.g. after an install finished). */
  setValue(value: string): void;
  /** Change one row (state, progress, error, …) and draw it again. */
  update(value: string, patch: Partial<ChoiceItem>): void;
  /** The row whose example is playing, or null. */
  setPlaying(value: string | null): void;
  destroy(): void;
}

const defaultTexts: ChoiceTexts = {
  hear: (n) => `Hear ${n}`,
  stopInstalling: (n) => `Stop installing ${n}`,
  installed: (n) => `${n} is ready`,
  noSample: 'No example to hear',
  notInstalled: (size) => (size ? `Not installed · ${size}` : 'Not installed'),
  installing: (p) => `Installing… ${p}%`,
  failed: (e) => (e ? `Couldn't install: ${e}` : "Couldn't install"),
  question: (i) =>
    [
      `Install ${i.name}?`,
      i.size,
      i.source && `from ${i.source}`,
      i.licence && `licence ${i.licence}`,
    ]
      .filter(Boolean)
      .join(' · '),
  install: 'Install',
  notNow: 'Not now',
  stop: 'Stop',
  tryAgain: 'Try again',
  isDefault: 'default',
  filter: 'Find',
  shown: (s, a) => `${s} of ${a} shown`,
};

let counter = 0;

function el<K extends keyof HTMLElementTagNameMap>(
  tag: K,
  className?: string,
  text?: string,
): HTMLElementTagNameMap[K] {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined) node.textContent = text;
  return node;
}

function button(className: string, text: string): HTMLButtonElement {
  const b = el('button', `ds-btn ${className}`, text);
  b.type = 'button';
  return b;
}

/** The status line under the name; empty for a plain ready row. */
function statusText(item: ChoiceItem, t: ChoiceTexts): string {
  switch (item.state) {
    case 'missing':
      return t.notInstalled(item.size);
    case 'installing':
      return t.installing(Math.round((item.progress ?? 0) * 100));
    case 'failed':
      return t.failed(item.error);
    case 'unavailable':
      return item.reason ?? '';
    default:
      return item.hasSample === false ? t.noSample : '';
  }
}

export function createChoiceList(options: ChoiceListOptions): ChoiceListHandle {
  const t: ChoiceTexts = { ...defaultTexts, ...options.texts };
  const id = `ds-choice-${++counter}`;
  const items = new Map(options.items.map((i) => [i.value, { ...i }]));
  let current = options.value;
  let playing: string | null = null;
  let asking: string | null = null; // row showing the install question
  let focused: string | undefined = current;

  const root = el('div', 'ds-choice');
  const fieldset = el('fieldset', 'ds-choice-list');
  fieldset.append(el('legend', 'ds-choice-legend', options.label));
  const live = el('p', 'ds-visually-hidden');
  live.setAttribute('role', 'status');

  let filter: HTMLInputElement | null = null;
  let count: HTMLElement | null = null;
  if (items.size >= (options.filterFrom ?? 8)) {
    const label = el('label', 'ds-choice-filter');
    label.append(el('span', 'ds-choice-filter-label', t.filter));
    filter = el('input', 'ds-input');
    filter.type = 'search';
    filter.setAttribute('aria-controls', `${id}-rows`);
    label.append(filter);
    count = el('span', 'ds-choice-count');
    count.setAttribute('aria-live', 'polite');
    root.append(label, count);
  }
  const rows = el('div', 'ds-choice-rows');
  rows.id = `${id}-rows`;
  fieldset.append(rows);
  root.append(fieldset, live);

  const rowEls = new Map<string, HTMLElement>();

  function draw(value: string): void {
    const item = items.get(value);
    if (!item) return;
    const row = renderRow(item);
    const old = rowEls.get(value);
    const hadFocus = old?.contains(document.activeElement) ? document.activeElement : null;
    if (old) old.replaceWith(row);
    else rows.append(row);
    rowEls.set(value, row);
    if (filter?.value) onFilter();
    if (hadFocus instanceof HTMLElement) {
      const same = hadFocus.dataset.part
        ? row.querySelector<HTMLElement>(`[data-part="${hadFocus.dataset.part}"]`)
        : null;
      (same ?? row.querySelector<HTMLElement>('input'))?.focus();
    }
  }

  function renderRow(item: ChoiceItem): HTMLElement {
    const state = item.state ?? 'ready';
    const row = el('div', 'ds-choice-row');
    row.dataset.value = item.value;
    row.dataset.state = state;
    if (item.value === current) row.dataset.chosen = '';

    const main = el('label', 'ds-choice-main');
    const radio = el('input', 'ds-choice-radio');
    radio.type = 'radio';
    radio.name = id;
    radio.value = item.value;
    radio.checked = item.value === current;
    radio.disabled = state === 'unavailable' || state === 'installing';
    radio.dataset.part = 'radio';
    const text = el('span', 'ds-choice-text');
    const name = el('span', 'ds-choice-name', item.name);
    text.append(name);
    if (item.isDefault) text.append(el('span', 'ds-choice-tag', t.isDefault));
    if (item.detail) text.append(el('span', 'ds-choice-detail', item.detail));
    main.append(radio, text);
    row.append(main);
    if (item.hasSample !== false) row.append(renderHear(item, radio.disabled));
    // Outside the label, so it isn't part of the radio's name; read as its description.
    const status = statusText(item, t);
    if (status) {
      const s = el('span', 'ds-choice-status', status);
      s.id = `${id}-${cssId(item.value)}-status`;
      radio.setAttribute('aria-describedby', s.id);
      row.append(s);
    }
    const extra = renderExtra(item, state);
    if (extra) row.append(extra);
    return row;
  }

  function renderHear(item: ChoiceItem, radioDisabled: boolean): HTMLButtonElement {
    const on = playing === item.value;
    const b = button('ds-btn--ghost ds-choice-hear', '');
    b.append(icon(on ? 'M4 4h8v8H4z' : 'M5 3l8 5-8 5z')); // inline SVG: emoji differ per phone
    b.setAttribute('aria-label', t.hear(item.name)); // same name; aria-pressed says it plays
    b.setAttribute('aria-pressed', String(on));
    b.dataset.part = 'hear';
    // A disabled radio can't take the focus, so its row's button stays in the Tab order.
    b.dataset.always = String(radioDisabled);
    b.tabIndex = radioDisabled || item.value === (focused ?? current) ? 0 : -1;
    b.addEventListener('click', () =>
      on ? options.onStopHearing?.(item.value) : options.onHear?.(item.value),
    );
    return b;
  }

  function renderExtra(item: ChoiceItem, state: ChoiceState): HTMLElement | null {
    if (state === 'installing') {
      const box = el('div', 'ds-choice-extra');
      const bar = el('progress', 'ds-choice-progress');
      bar.max = 1;
      bar.value = item.progress ?? 0;
      bar.setAttribute('aria-label', t.installing(Math.round((item.progress ?? 0) * 100)));
      const stop = button('ds-choice-stop', t.stop);
      stop.setAttribute('aria-label', t.stopInstalling(item.name));
      stop.dataset.part = 'stop';
      stop.addEventListener('click', () => options.onStop?.(item.value));
      box.append(bar, stop);
      return box;
    }
    if (state === 'failed' && asking !== item.value) {
      // The failure line has its own "Try again"; that click is the consent.
      const box = el('div', 'ds-choice-extra');
      const retry = button('ds-choice-retry', t.tryAgain);
      retry.setAttribute('aria-label', `${t.tryAgain}: ${item.name}`);
      retry.dataset.part = 'retry';
      retry.addEventListener('click', () => startInstall(item.value));
      box.append(retry);
      return box;
    }
    if (asking !== item.value || (state !== 'missing' && state !== 'failed')) return null;
    const box = el('div', 'ds-choice-extra ds-choice-question');
    box.setAttribute('role', 'group');
    const q = el('p', 'ds-choice-question-text', t.question(item));
    q.id = `${id}-${cssId(item.value)}-q`;
    box.setAttribute('aria-labelledby', q.id);
    const install = button('ds-btn--primary', state === 'failed' ? t.tryAgain : t.install);
    install.dataset.part = 'install';
    install.addEventListener('click', () => startInstall(item.value));
    const later = button('', t.notNow);
    later.dataset.part = 'later';
    later.addEventListener('click', () => {
      asking = null;
      draw(item.value);
      rowEls.get(item.value)?.querySelector<HTMLElement>('input')?.focus();
    });
    box.append(q, install, later);
    return box;
  }

  function startInstall(value: string): void {
    asking = null;
    options.onInstall?.(value); // the page usually calls update(value, { state: 'installing' })
    draw(value);
    focusIn(value, ['stop', 'retry', 'radio']);
  }

  /** Focus the first of these parts in the row that exists and isn't disabled. */
  function focusIn(value: string, parts: string[]): void {
    const row = rowEls.get(value);
    for (const part of parts) {
      const target = row?.querySelector<HTMLInputElement>(`[data-part="${part}"]`);
      if (target && !target.disabled) return target.focus();
    }
  }

  function announce(text: string): void {
    live.textContent = '';
    live.textContent = text;
  }

  function setFocused(value: string): void {
    if (focused === value) return;
    focused = value;
    rowEls.forEach((row, v) => {
      const hear = row.querySelector<HTMLElement>('.ds-choice-hear');
      if (hear) hear.tabIndex = v === value || hear.dataset.always === 'true' ? 0 : -1;
    });
  }

  const onChange = (e: Event): void => {
    const radio = e.target as HTMLInputElement;
    if (radio.type !== 'radio') return;
    const item = items.get(radio.value);
    if (!item) return;
    const state = item.state ?? 'ready';
    if (state === 'missing' || state === 'failed') {
      // Don't choose it: put the choice back and ask in the row.
      radio.checked = false;
      const was = current ? rowEls.get(current)?.querySelector<HTMLInputElement>('input') : null;
      if (was) was.checked = true;
      const before = asking;
      asking = item.value;
      if (before && before !== item.value) draw(before);
      draw(item.value);
      announce(t.question(item));
      return;
    }
    const before = current;
    current = item.value;
    if (asking) {
      const a = asking;
      asking = null;
      draw(a);
    }
    if (before) draw(before);
    draw(item.value);
    options.onChoose?.(item.value);
  };
  const onFocusIn = (e: Event): void => {
    const row = (e.target as HTMLElement).closest<HTMLElement>('.ds-choice-row');
    if (row?.dataset.value) setFocused(row.dataset.value);
  };
  const onFilter = (): void => {
    if (!filter || !count) return;
    const q = filter.value.trim().toLowerCase();
    let shown = 0;
    rowEls.forEach((row, v) => {
      const item = items.get(v);
      const hay = `${item?.name} ${item?.detail ?? ''}`.toLowerCase();
      const show = !q || hay.includes(q) || v === current || v === asking;
      row.hidden = !show;
      if (show) shown++;
    });
    count.textContent = q ? t.shown(shown, items.size) : '';
  };

  items.forEach((_, v) => draw(v));
  fieldset.addEventListener('change', onChange);
  fieldset.addEventListener('focusin', onFocusIn);
  filter?.addEventListener('input', onFilter);

  return {
    el: root,
    value: () => current,
    setValue: (value: string) => {
      if (!items.has(value)) return;
      const before = current;
      current = value;
      if (before) draw(before);
      draw(value);
    },
    update: (value: string, patch: Partial<ChoiceItem>) => {
      const item = items.get(value);
      if (!item) return;
      const was = item.state ?? 'ready';
      Object.assign(item, patch);
      const now = item.state ?? 'ready';
      const row = rowEls.get(value);
      if (was === 'installing' && now === 'installing' && row) {
        // Progress only: change it in place, so a click on Stop isn't lost mid-press.
        const p = Math.round((item.progress ?? 0) * 100);
        const bar = row.querySelector('progress');
        if (bar) {
          bar.value = item.progress ?? 0;
          bar.setAttribute('aria-label', t.installing(p));
        }
        const status = row.querySelector('.ds-choice-status');
        if (status) status.textContent = t.installing(p);
        return;
      }
      draw(value);
      if (was !== now)
        announce(now === 'ready' ? t.installed(item.name) : `${item.name}: ${statusText(item, t)}`);
    },
    setPlaying: (value: string | null) => {
      const before = playing;
      playing = value;
      if (before) draw(before);
      if (value) draw(value);
    },
    destroy: () => {
      fieldset.removeEventListener('change', onChange);
      fieldset.removeEventListener('focusin', onFocusIn);
      filter?.removeEventListener('input', onFilter);
      root.remove();
    },
  };
}

function icon(path: string): SVGSVGElement {
  const ns = 'http://www.w3.org/2000/svg';
  const svg = document.createElementNS(ns, 'svg');
  svg.setAttribute('viewBox', '0 0 16 16');
  svg.setAttribute('width', '16');
  svg.setAttribute('height', '16');
  svg.setAttribute('fill', 'currentColor');
  svg.setAttribute('aria-hidden', 'true');
  const p = document.createElementNS(ns, 'path');
  p.setAttribute('d', path);
  svg.append(p);
  return svg;
}

function cssId(value: string): string {
  return value.replace(/[^\w-]/g, '_');
}
