import { readFileSync } from 'node:fs';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import {
  bindMenu,
  bindSlider,
  bindSwitch,
  bindTabs,
  createSwitch,
  showToast,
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

describe('slider', () => {
  function make(value = '1.2', def = '1') {
    document.body.innerHTML = `
      <div class="ds-slider" data-default="${def}">
        <label for="s">Speed</label><output class="ds-slider-value" for="s"></output>
        <div class="ds-slider-track">
          <input type="range" class="ds-slider-input" id="s" min="0.5" max="2" step="0.1" value="${value}">
        </div>
        <button type="button" class="ds-btn ds-slider-reset">Back to the default</button>
      </div>`;
    const root = document.querySelector<HTMLElement>('.ds-slider')!;
    return {
      root,
      input: root.querySelector<HTMLInputElement>('input')!,
      output: root.querySelector('output')!,
      reset: root.querySelector<HTMLButtonElement>('.ds-slider-reset')!,
    };
  }

  it('shows the value, tells screen readers, and marks a change', () => {
    const { root, input, output, reset } = make();
    bindSlider(root, { format: (v) => `${v.toFixed(1)} ×`, valueText: (v) => `${v} times` });
    expect(output.textContent).toBe('1.2 ×');
    expect(input.getAttribute('aria-valuetext')).toBe('1.2 times');
    expect(output.getAttribute('aria-live')).toBe('off');
    expect(root.hasAttribute('data-changed')).toBe(true);
    expect(reset.hidden).toBe(false);
    expect(root.style.getPropertyValue('--ds-slider-default')).toBe(String(0.5 / 1.5));
  });

  it('fires onInput while dragging and onChange on letting go', () => {
    const { root, input } = make();
    const onInput = vi.fn();
    const onChange = vi.fn();
    bindSlider(root, { onInput, onChange });
    input.value = '1.5';
    input.dispatchEvent(new Event('input'));
    input.value = '1.6';
    input.dispatchEvent(new Event('input'));
    input.dispatchEvent(new Event('change'));
    expect(onInput.mock.calls.map(([v]) => v)).toEqual([1.5, 1.6]);
    expect(onChange.mock.calls).toEqual([[1.6]]);
  });

  it('"Back to the default" resets, fires both, hides itself and keeps the focus', () => {
    const { root, input, reset } = make();
    const onChange = vi.fn();
    bindSlider(root, { onChange });
    reset.click();
    expect(input.value).toBe('1');
    expect(onChange).toHaveBeenCalledWith(1);
    expect(reset.hidden).toBe(true);
    expect(root.hasAttribute('data-changed')).toBe(false);
    expect(document.activeElement).toBe(input);
  });

  it('hides the reset at the default and on a disabled slider', () => {
    const at = make('1');
    bindSlider(at.root);
    expect(at.reset.hidden).toBe(true);
    const off = make('1.5');
    off.input.disabled = true;
    bindSlider(off.root);
    expect(off.reset.hidden).toBe(true);
  });

  it('says "default" at the default, and snaps a default outside the range', () => {
    const at = make('1');
    bindSlider(at.root);
    expect(at.input.getAttribute('aria-valuetext')).toBe('1, default');
    const out = make('2', '5'); // max is 2: the browser can only reach 2
    bindSlider(out.root);
    expect(out.root.hasAttribute('data-changed')).toBe(false);
    expect(out.reset.hidden).toBe(true);
  });

  it('without a default: no mark, no reset; destroy() removes the listeners', () => {
    const { root, input, reset } = make();
    delete root.dataset.default;
    const onChange = vi.fn();
    const h = bindSlider(root, { onChange });
    expect(root.classList.contains('ds-slider--no-default')).toBe(true);
    expect(reset.hidden).toBe(true);
    h.destroy();
    input.dispatchEvent(new Event('change'));
    expect(onChange).not.toHaveBeenCalled();
  });

  it('set() changes the value without callbacks', () => {
    const { root, output } = make();
    const onChange = vi.fn();
    const h = bindSlider(root, { onChange });
    h.set(2);
    expect(output.textContent).toBe('2');
    expect(h.value()).toBe(2);
    expect(onChange).not.toHaveBeenCalled();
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
    // Part-local values (e.g. --ds-slider-pos, set by js/slider.ts) are declared in components.css.
    for (const m of comp.matchAll(/(--ds-[\w-]+)\s*:/g)) defined.add(m[1]);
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
