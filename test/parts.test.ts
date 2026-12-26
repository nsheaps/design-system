import { readFileSync } from 'node:fs';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import {
  bindMenu,
  bindSwitch,
  bindTabs,
  createChoiceList,
  createSwitch,
  showToast,
  type ChoiceItem,
} from '../src/js/index';

const key = (el: Element, k: string) =>
  el.dispatchEvent(new KeyboardEvent('keydown', { key: k, bubbles: true, cancelable: true }));

afterEach(() => {
  document.body.innerHTML = '';
});

describe('switch', () => {
  it('flips aria-checked on click and reports the new state', () => {
    const onChange = vi.fn();
    const el = createSwitch('Auto-save', false, { onChange });
    document.body.append(el);
    expect(el.getAttribute('role')).toBe('switch');
    expect(el.getAttribute('aria-label')).toBe('Auto-save');
    el.click();
    expect(el.getAttribute('aria-checked')).toBe('true');
    expect(onChange).toHaveBeenCalledWith(true);
  });

  it('does nothing when disabled', () => {
    document.body.innerHTML = '<button class="ds-switch" aria-checked="false" disabled></button>';
    const el = document.querySelector<HTMLButtonElement>('.ds-switch')!;
    bindSwitch(el);
    el.dispatchEvent(new MouseEvent('click'));
    expect(el.getAttribute('aria-checked')).toBe('false');
  });
});

describe('tabs', () => {
  beforeEach(() => {
    document.body.innerHTML = `
      <div class="ds-tabs" aria-orientation="vertical">
        <button class="ds-tab" id="t1" aria-controls="p1">A</button>
        <button class="ds-tab" id="t2" aria-controls="p2">B</button>
        <button class="ds-tab" id="t3" aria-controls="p3">C</button>
      </div>
      <div id="p1"></div><div id="p2"></div><div id="p3"></div>`;
  });

  it('selects the first tab, shows only its panel, roving tabindex', () => {
    bindTabs(document.querySelector('.ds-tabs')!);
    const tabs = document.querySelectorAll<HTMLElement>('[role="tab"]');
    expect(tabs).toHaveLength(3);
    expect(tabs[0]!.getAttribute('aria-selected')).toBe('true');
    expect(tabs[1]!.tabIndex).toBe(-1);
    expect(document.getElementById('p1')!.hidden).toBe(false);
    expect(document.getElementById('p2')!.hidden).toBe(true);
    expect(document.getElementById('p1')!.getAttribute('role')).toBe('tabpanel');
  });

  it('moves with arrow keys, wraps, and supports Home/End', () => {
    bindTabs(document.querySelector('.ds-tabs')!);
    const [a, b, c] = Array.from(document.querySelectorAll<HTMLElement>('[role="tab"]'));
    a!.focus();
    key(a!, 'ArrowDown');
    expect(document.activeElement).toBe(b);
    expect(b!.getAttribute('aria-selected')).toBe('true');
    expect(document.getElementById('p2')!.hidden).toBe(false);
    key(b!, 'End');
    expect(document.activeElement).toBe(c);
    key(c!, 'ArrowDown');
    expect(document.activeElement).toBe(a);
    key(a!, 'ArrowUp');
    expect(document.activeElement).toBe(c);
    key(c!, 'Home');
    expect(document.activeElement).toBe(a);
  });

  it('selects on click', () => {
    bindTabs(document.querySelector('.ds-tabs')!);
    document.getElementById('t3')!.click();
    expect(document.getElementById('p3')!.hidden).toBe(false);
    expect(document.getElementById('p1')!.hidden).toBe(true);
  });
});

describe('menu', () => {
  let trigger: HTMLElement;
  let menu: HTMLElement;
  const onSelect = vi.fn();

  beforeEach(() => {
    onSelect.mockReset();
    document.body.innerHTML = `
      <button id="trig">Menu</button>
      <div class="ds-menu" id="m">
        <button class="ds-menu-item">One</button>
        <button class="ds-menu-item" aria-disabled="true">Two</button>
        <button class="ds-menu-item">Three</button>
      </div>
      <button id="outside">Outside</button>`;
    trigger = document.getElementById('trig')!;
    menu = document.getElementById('m')!;
    bindMenu(trigger, menu, { onSelect });
  });

  it('starts closed with the right ARIA', () => {
    expect(menu.hidden).toBe(true);
    expect(menu.getAttribute('role')).toBe('menu');
    expect(trigger.getAttribute('aria-haspopup')).toBe('menu');
    expect(trigger.getAttribute('aria-expanded')).toBe('false');
    expect(trigger.getAttribute('aria-controls')).toBe('m');
  });

  it('opens with ArrowDown on the first item and moves with arrows', () => {
    key(trigger, 'ArrowDown');
    const items = menu.querySelectorAll<HTMLElement>('[role="menuitem"]');
    expect(menu.hidden).toBe(false);
    expect(trigger.getAttribute('aria-expanded')).toBe('true');
    expect(document.activeElement).toBe(items[0]);
    key(items[0]!, 'ArrowDown');
    expect(document.activeElement).toBe(items[1]);
    key(items[1]!, 'End');
    expect(document.activeElement).toBe(items[2]);
    key(items[2]!, 'ArrowDown');
    expect(document.activeElement).toBe(items[0]);
  });

  it('Space on an item chooses it once even when a click follows', () => {
    trigger.click();
    const first = menu.querySelector<HTMLElement>('[role="menuitem"]')!;
    key(first, ' ');
    first.click();
    expect(onSelect).toHaveBeenCalledTimes(1);
  });

  it('opens with ArrowUp on the last item', () => {
    key(trigger, 'ArrowUp');
    expect(document.activeElement?.textContent).toBe('Three');
  });

  it('Escape closes and returns focus to the trigger', () => {
    trigger.click();
    key(document.activeElement!, 'Escape');
    expect(menu.hidden).toBe(true);
    expect(document.activeElement).toBe(trigger);
  });

  it('Enter activates an item, skips disabled ones', () => {
    trigger.click();
    const items = menu.querySelectorAll<HTMLElement>('[role="menuitem"]');
    items[1]!.focus();
    key(items[1]!, 'Enter');
    expect(onSelect).not.toHaveBeenCalled();
    expect(menu.hidden).toBe(false);
    items[2]!.focus();
    key(items[2]!, 'Enter');
    expect(onSelect).toHaveBeenCalledWith(items[2]);
    expect(menu.hidden).toBe(true);
  });

  it('a pointer press outside closes it', () => {
    trigger.click();
    document.getElementById('outside')!.dispatchEvent(new Event('pointerdown', { bubbles: true }));
    expect(menu.hidden).toBe(true);
  });
});

describe('toast', () => {
  beforeEach(() => vi.useFakeTimers());
  afterEach(() => vi.useRealTimers());

  it('adds to a polite live region and auto-dismisses', () => {
    showToast('Saved', { type: 'success', duration: 5000 });
    const region = document.querySelector('.ds-toast-region')!;
    expect(region.getAttribute('aria-live')).toBe('polite');
    expect(region.textContent).toContain('Saved');
    expect(region.querySelector('.ds-toast--success')).not.toBeNull();
    vi.advanceTimersByTime(5001);
    expect(region.querySelector('.ds-toast')).toBeNull();
  });

  it('error toasts are alerts; dismiss button has a label and works', () => {
    showToast('Push failed', { type: 'error', duration: 0 });
    const toast = document.querySelector('.ds-toast--error')!;
    expect(toast.getAttribute('role')).toBe('alert');
    const close = toast.querySelector<HTMLButtonElement>('.ds-toast-close')!;
    expect(close.getAttribute('aria-label')).toBe('Dismiss');
    close.click();
    expect(document.querySelector('.ds-toast')).toBeNull();
  });

  it('reuses one region for many toasts', () => {
    showToast('a');
    showToast('b');
    expect(document.querySelectorAll('.ds-toast-region')).toHaveLength(1);
    expect(document.querySelectorAll('.ds-toast')).toHaveLength(2);
  });
});

describe('choice list', () => {
  const voices = (): ChoiceItem[] => [
    { value: 'a', name: 'Imogen', detail: 'English · Phonon', isDefault: true },
    { value: 'b', name: 'Daniel', hasSample: false },
    { value: 'c', name: 'Zoey', state: 'missing', size: '312 MB', source: 'x.com', licence: 'MIT' },
    { value: 'd', name: 'Karen', state: 'unavailable', reason: 'Not on this Mac' },
  ];
  function make(extra: Partial<Parameters<typeof createChoiceList>[0]> = {}) {
    const list = createChoiceList({ label: 'Voice', items: voices(), value: 'a', ...extra });
    document.body.append(list.el);
    const radio = (v: string) =>
      list.el.querySelector<HTMLInputElement>(`[data-value="${v}"] input[type="radio"]`)!;
    const row = (v: string) => list.el.querySelector<HTMLElement>(`[data-value="${v}"]`)!;
    return { list, radio, row };
  }
  const choose = (r: HTMLInputElement) => {
    r.checked = true;
    r.dispatchEvent(new Event('change', { bubbles: true }));
  };

  it('is a named radio group with the current choice checked', () => {
    const { list, radio, row } = make();
    expect(list.el.querySelector('legend')?.textContent).toBe('Voice');
    expect(radio('a').checked).toBe(true);
    expect(row('a').hasAttribute('data-chosen')).toBe(true);
    expect(radio('d').disabled).toBe(true);
    expect(document.getElementById(radio('d').getAttribute('aria-describedby')!)?.textContent).toBe(
      'Not on this Mac',
    );
  });

  it('chooses a ready row', () => {
    const onChoose = vi.fn();
    const { list, radio, row } = make({ onChoose });
    choose(radio('b'));
    expect(onChoose).toHaveBeenCalledWith('b');
    expect(list.value()).toBe('b');
    expect(row('b').hasAttribute('data-chosen')).toBe(true);
    expect(row('a').hasAttribute('data-chosen')).toBe(false);
  });

  it('asks before installing a missing row, and keeps the choice', () => {
    const onChoose = vi.fn();
    const onInstall = vi.fn();
    const { list, radio, row } = make({ onChoose, onInstall });
    choose(radio('c'));
    expect(onChoose).not.toHaveBeenCalled();
    expect(list.value()).toBe('a');
    expect(radio('a').checked).toBe(true);
    const q = row('c').querySelector('.ds-choice-question')!;
    expect(q.getAttribute('role')).toBe('group');
    expect(q.textContent).toContain('312 MB');
    expect(q.textContent).toContain('MIT');
    row('c').querySelector<HTMLButtonElement>('[data-part="install"]')!.click();
    expect(onInstall).toHaveBeenCalledWith('c');
    expect(row('c').querySelector('.ds-choice-question')).toBeNull();
  });

  it('"Not now" closes the question', () => {
    const { radio, row } = make();
    choose(radio('c'));
    row('c').querySelector<HTMLButtonElement>('[data-part="later"]')!.click();
    expect(row('c').querySelector('.ds-choice-question')).toBeNull();
  });

  it('shows progress with Stop, then "Try again" after a failure', () => {
    const onStop = vi.fn();
    const { list, radio, row } = make({ onStop });
    list.update('c', { state: 'installing', progress: 0.45 });
    expect(row('c').querySelector('.ds-choice-status')?.textContent).toBe('Installing… 45%');
    expect(radio('c').disabled).toBe(true);
    row('c').querySelector<HTMLButtonElement>('[data-part="stop"]')!.click();
    expect(onStop).toHaveBeenCalledWith('c');
    const stop = row('c').querySelector('[data-part="stop"]');
    list.update('c', { progress: 0.6 }); // progress only: the same Stop button stays
    expect(row('c').querySelector('[data-part="stop"]')).toBe(stop);
    expect(row('c').querySelector('.ds-choice-status')?.textContent).toBe('Installing… 60%');
    list.update('c', { state: 'failed', error: 'the line broke off' });
    expect(row('c').querySelector('.ds-choice-status')?.textContent).toContain('broke off');
    expect(list.el.querySelector('[role="status"]')?.textContent).toContain('broke off');
    expect(row('c').querySelector('[data-part="retry"]')?.textContent).toBe('Try again');
    choose(radio('c'));
    expect(row('c').querySelector('[data-part="install"]')?.textContent).toBe('Try again');
  });

  it('moves the focus to Stop after Install, and ignores unknown values', () => {
    const { list, radio, row } = make({
      onInstall: (v) => list.update(v, { state: 'installing', progress: 0 }),
    });
    choose(radio('c'));
    row('c').querySelector<HTMLButtonElement>('[data-part="install"]')!.click();
    expect(document.activeElement).toBe(row('c').querySelector('[data-part="stop"]'));
    list.setValue('nope');
    expect(list.value()).toBe('a');
    list.destroy();
    expect(list.el.isConnected).toBe(false);
  });

  it('has one hear button in the Tab order, a pressed state, and none without an example', () => {
    const onHear = vi.fn();
    const { list, row } = make({ onHear });
    const hear = (v: string) => row(v).querySelector<HTMLButtonElement>('.ds-choice-hear');
    expect(hear('a')!.tabIndex).toBe(0);
    expect(hear('c')!.tabIndex).toBe(-1);
    expect(hear('b')).toBeNull();
    expect(row('b').querySelector('.ds-choice-status')?.textContent).toBe('No example to hear');
    hear('a')!.click();
    expect(onHear).toHaveBeenCalledWith('a');
    list.setPlaying('a');
    expect(hear('a')!.getAttribute('aria-pressed')).toBe('true');
    expect(hear('a')!.getAttribute('aria-label')).toBe('Hear Imogen');
    // the unavailable row's radio can't be focused, so its button stays reachable
    expect(hear('d')!.tabIndex).toBe(0);
  });

  it('filters many rows and keeps the choice visible', () => {
    const { list, row } = make({ filterFrom: 2 });
    const search = list.el.querySelector<HTMLInputElement>('input[type="search"]')!;
    search.value = 'zoe';
    search.dispatchEvent(new Event('input'));
    expect(row('c').hidden).toBe(false);
    expect(row('b').hidden).toBe(true);
    expect(row('a').hidden).toBe(false); // the current choice stays
    expect(list.el.querySelector('.ds-choice-count')?.textContent).toBe('2 of 4 shown');
  });
});

describe('tokens.css', () => {
  const css = readFileSync('src/tokens.css', 'utf8');
  it('covers colour, spacing, type, radius, shadow and motion', () => {
    for (const prefix of ['color', 'space', 'text', 'font', 'radius', 'shadow', 'duration']) {
      expect(css).toMatch(new RegExp(`--ds-${prefix}-`));
    }
  });
  it('components.css only uses tokens that exist', () => {
    const defined = new Set(Array.from(css.matchAll(/(--ds-[\w-]+)\s*:/g), (m) => m[1]));
    const comp = readFileSync('src/components.css', 'utf8');
    const used = new Set(Array.from(comp.matchAll(/var\((--ds-[\w-]+)/g), (m) => m[1]));
    expect([...used].filter((u) => !defined.has(u))).toEqual([]);
  });
});

describe('looks/call.css', () => {
  const defined = new Set(
    Array.from(readFileSync('src/tokens.css', 'utf8').matchAll(/(--ds-[\w-]+)\s*:/g), (m) => m[1]),
  );
  const look = readFileSync('src/looks/call.css', 'utf8');
  it('only sets tokens that tokens.css defines', () => {
    const set = Array.from(look.matchAll(/(--ds-[\w-]+)\s*:/g), (m) => m[1]);
    expect(set.length).toBeGreaterThan(30);
    expect(set.filter((t) => !defined.has(t))).toEqual([]);
  });
  it('gives every colour a light and a dark value, except the switch', () => {
    const colours = Array.from(look.matchAll(/(--ds-color-[\w-]+)\s*:\s*([^;]+);/g));
    const single = colours.filter(
      ([, , v]) => !/^light-dark\(|^transparent$/.test((v ?? '').trim()),
    );
    expect(single.map(([, n]) => n)).toEqual(['--ds-color-switch-on']);
  });
  it('has the old page values for the key colours (wish 227)', () => {
    const value = (name: string) =>
      new RegExp(`${name}:\\s*([^;]+);`).exec(look)?.[1]?.replace(/\s+/g, ' ').trim();
    expect({
      page: value('--ds-color-bg-page'),
      text: value('--ds-color-text'),
      accent: value('--ds-color-accent'),
      hangup: value('--ds-color-hangup'),
      focus: value('--ds-color-focus'),
      talking: value('--ds-color-state-talking'),
      working: value('--ds-color-state-working'),
    }).toEqual({
      page: 'light-dark(#f3f5f4, #111816)',
      text: 'light-dark(#17211e, #e8eeec)',
      accent: 'light-dark(#0b6b50, #5fd0ab)',
      hangup: 'light-dark(#b3261e, #ff8f85)',
      focus: 'light-dark(#3559c7, #92acff)',
      talking: 'light-dark(#0b6b30, #58d17c)',
      working: 'light-dark(#3559c7, #92acff)',
    });
  });
});
