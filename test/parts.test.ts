import { readFileSync } from 'node:fs';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import {
  bindMenu,
  bindMessages,
  bindTaskPreviews,
  type TaskPreviewOptions,
  bindSwitch,
  bindTabs,
  createSwitch,
  highlightMessage,
  bindSlider,
  createChoiceList,
  type ChoiceItem,
  showToast,
  motionScale,
  bindBubbles,
  createIcon,
  iconMarkup,
  icons,
  type IconName,
  setVoiceLevel,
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

  it('leaves keys with Alt, Ctrl or Cmd to the browser', () => {
    document.body.innerHTML = `
      <div role="tablist" id="tl">
        <button role="tab" aria-controls="p1">A</button>
        <button role="tab" aria-controls="p2">B</button>
      </div>
      <div role="tabpanel" id="p1"></div><div role="tabpanel" id="p2"></div>`;
    bindTabs(document.getElementById('tl')!);
    const a = document.querySelector<HTMLElement>('[role="tab"]')!;
    a.focus();
    for (const mod of ['altKey', 'ctrlKey', 'metaKey']) {
      const ev = new KeyboardEvent('keydown', {
        key: 'ArrowRight',
        bubbles: true,
        cancelable: true,
        [mod]: true,
      });
      a.dispatchEvent(ev);
      expect(ev.defaultPrevented).toBe(false);
      expect(document.activeElement).toBe(a);
    }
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

describe('chat messages', () => {
  it('opens and closes "Words said" with aria-expanded', () => {
    document.body.innerHTML = `
      <div class="ds-chat">
        <article class="ds-msg ds-msg--agent">
          <button type="button" class="ds-msg-words-btn" data-ds-toggle aria-controls="w">Words said</button>
          <div class="ds-msg-words" id="w" hidden>said</div>
        </article>
      </div>`;
    const chat = document.querySelector<HTMLElement>('.ds-chat')!;
    const h = bindMessages(chat);
    const btn = chat.querySelector<HTMLButtonElement>('button')!;
    const words = document.getElementById('w')!;
    expect(btn.getAttribute('aria-expanded')).toBe('false');
    btn.click();
    expect(words.hidden).toBe(false);
    expect(btn.getAttribute('aria-expanded')).toBe('true');
    btn.click();
    expect(words.hidden).toBe(true);
    h.destroy();
    btn.click();
    expect(words.hidden).toBe(true);
  });

  it('needs no inline styles (CSP style-src self)', () => {
    for (const f of ['demo/index.html', 'src/components.css', 'src/looks/call.css']) {
      expect(readFileSync(f, 'utf8')).not.toMatch(/\sstyle="/);
    }
  });

  it('frames a message for a while after a link led to it', () => {
    vi.useFakeTimers();
    const m = document.createElement('article');
    highlightMessage(m, 5000);
    expect(m.hasAttribute('data-jumped')).toBe(true);
    vi.advanceTimersByTime(5000);
    expect(m.hasAttribute('data-jumped')).toBe(false);
    vi.useRealTimers();
  });
});

describe('task preview', () => {
  function setup(
    render: TaskPreviewOptions['render'] = (id, card) => void (card.textContent = `Task ${id}`),
  ) {
    document.body.innerHTML = `<p id="m"><a class="ds-task-link" data-task="14" href="#t14">#14</a></p>`;
    const h = bindTaskPreviews(document.getElementById('m')!, { render });
    const link = document.querySelector<HTMLAnchorElement>('a')!;
    const card = () => document.querySelector<HTMLElement>('.ds-task-preview')!;
    return { h, link, card };
  }

  it('shows on focus, describes the link, and Escape hides it', () => {
    const { h, link, card } = setup();
    link.focus();
    expect(card().hidden).toBe(false);
    expect(card().getAttribute('role')).toBe('tooltip');
    expect(card().textContent).toBe('Task 14');
    expect(link.getAttribute('aria-describedby')).toBe(card().id);
    document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape' }));
    expect(card().hidden).toBe(true);
    expect(link.hasAttribute('aria-describedby')).toBe(false);
    h.destroy();
    expect(document.querySelector('.ds-task-preview')).toBeNull();
  });

  it('shows on hover after a delay, and nothing when render says no', () => {
    vi.useFakeTimers();
    const { h, link, card } = setup();
    link.dispatchEvent(new MouseEvent('mouseover', { bubbles: true }));
    expect(card().hidden).toBe(true);
    vi.advanceTimersByTime(300);
    expect(card().hidden).toBe(false);
    // Moving between parts of the link neither hides nor redraws the card
    const spin = document.createElement('span');
    link.append(spin);
    const first = card().firstChild;
    link.dispatchEvent(new MouseEvent('mouseout', { bubbles: true, relatedTarget: spin }));
    spin.dispatchEvent(new MouseEvent('mouseover', { bubbles: true, relatedTarget: link }));
    vi.advanceTimersByTime(500);
    expect(card().hidden).toBe(false);
    expect(card().firstChild).toBe(first);
    // Onto the card keeps it; leaving the card hides it
    link.dispatchEvent(new MouseEvent('mouseout', { bubbles: true, relatedTarget: card() }));
    card().dispatchEvent(new MouseEvent('mouseenter'));
    vi.advanceTimersByTime(500);
    expect(card().hidden).toBe(false);
    card().dispatchEvent(new MouseEvent('mouseleave'));
    vi.advanceTimersByTime(150);
    expect(card().hidden).toBe(true);
    vi.useRealTimers();
    h.destroy();
    const none = setup(() => false);
    none.link.focus();
    expect(none.card().hidden).toBe(true);
    none.h.destroy();
  });

  it('hides when the page scrolls', () => {
    const { h, link, card } = setup();
    link.focus();
    document.dispatchEvent(new Event('scroll'));
    expect(card().hidden).toBe(true);
    h.destroy();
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
  it('motionScale() keeps 0 as 0 and falls back to 1 only for a non-number', () => {
    document.documentElement.style.setProperty('--ds-motion-scale', '0');
    expect(motionScale()).toBe(0);
    document.documentElement.style.setProperty('--ds-motion-scale', '0.4');
    expect(motionScale()).toBe(0.4);
    document.documentElement.style.removeProperty('--ds-motion-scale');
    expect(motionScale()).toBe(1);
  });

  it('scales every duration by one speed setting with five steps; reduce motion wins', () => {
    for (const m of css.matchAll(/(--ds-duration-[\w-]+):\s*([^;]+);/g)) {
      expect(m[2], m[1]).toMatch(/var\(--ds-motion-scale\)/);
    }
    const steps = { slowest: '2', slower: '1.5', normal: '1', faster: '0.67', fastest: '0.4' };
    for (const [step, f] of Object.entries(steps)) {
      expect(css).toMatch(
        new RegExp(`\\[data-ds-motion='${step}'\\] \\{\\s*--ds-motion-scale: ${f};`),
      );
    }
    const reduce = css.slice(css.indexOf('prefers-reduced-motion: reduce'));
    expect(reduce).toMatch(/--ds-motion-scale: 0;/);
    expect(css.indexOf('prefers-reduced-motion: reduce')).toBeGreaterThan(css.indexOf("'fastest'"));
  });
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

describe('icons', () => {
  const names = Object.keys(icons) as IconName[];

  it('makes a hidden, currentColor-ready svg for every icon', () => {
    for (const name of names) {
      const svg = createIcon(name);
      expect(svg.getAttribute('class')).toBe('ds-icon');
      expect(svg.getAttribute('aria-hidden')).toBe('true');
      expect(svg.getAttribute('viewBox')).toBe(icons[name].viewBox);
      expect(svg.querySelector('path')!.getAttribute('d')).toBe(icons[name].d);
    }
  });

  it('gives the same shape as markup', () => {
    document.body.innerHTML = iconMarkup('micOff');
    const svg = document.querySelector('svg')!;
    expect(svg.getAttribute('aria-hidden')).toBe('true');
    expect(svg.querySelector('path')!.getAttribute('d')).toBe(icons.micOff.d);
  });

  it('uses the Material Symbols grid for all but the push-to-talk stand-in', () => {
    const own = names.filter((n) => icons[n].viewBox !== '0 -960 960 960');
    expect(own).toEqual(['pushToTalk']);
  });

  it('fills icons with the text colour', () => {
    const css = readFileSync('src/components.css', 'utf8');
    expect(css).toMatch(/\.ds-icon\s*\{[^}]*fill:\s*currentColor/);
  });
});

describe('call bar', () => {
  const css = readFileSync('src/components.css', 'utf8');
  const look = readFileSync('src/looks/call.css', 'utf8');
  const escape = () =>
    document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true }));

  beforeEach(() => {
    document.body.innerHTML = `
      <div class="ds-callbar">
        <button class="ds-round" id="a" aria-label="Mute"><span class="ds-bubble">Mute</span></button>
        <button class="ds-round" id="b" aria-label="Menu" data-ds-bubble="shown"><span class="ds-bubble">Menu</span></button>
        <button class="ds-round" id="c" aria-label="Plain"></button>
      </div>`;
  });

  it('hides the bubble of the focused button on Escape, until the focus moves on', () => {
    const bar = document.querySelector<HTMLElement>('.ds-callbar')!;
    const handle = bindBubbles(bar);
    const a = document.getElementById('a')!;
    a.focus();
    escape();
    expect(a.dataset.dsBubble).toBe('hidden');
    document.getElementById('c')!.focus();
    expect(a.dataset.dsBubble).toBeUndefined();
    handle.destroy();
  });

  it('hides the bubble under the pointer on Escape, until the pointer leaves', () => {
    const bar = document.querySelector<HTMLElement>('.ds-callbar')!;
    bindBubbles(bar);
    const a = document.getElementById('a')!;
    a.querySelector('.ds-bubble')!.dispatchEvent(new Event('pointerover', { bubbles: true }));
    escape();
    expect(a.dataset.dsBubble).toBe('hidden');
    bar.dispatchEvent(new Event('pointerleave'));
    expect(a.dataset.dsBubble).toBeUndefined();
  });

  it('leaves a bubble that is meant to stay shown, and stops after destroy', () => {
    const bar = document.querySelector<HTMLElement>('.ds-callbar')!;
    const b = document.getElementById('b')!;
    const a = document.getElementById('a')!;
    const handle = bindBubbles(bar);
    b.focus();
    escape();
    expect(b.dataset.dsBubble).toBe('shown');
    handle.destroy();
    a.focus();
    escape();
    expect(a.dataset.dsBubble).toBeUndefined();
  });

  it('keeps the voice level between 0 and 1', () => {
    const el = document.createElement('span');
    setVoiceLevel(el, 0.4);
    expect(el.style.getPropertyValue('--ds-voice-level')).toBe('0.4');
    setVoiceLevel(el, 3);
    expect(el.style.getPropertyValue('--ds-voice-level')).toBe('1');
    setVoiceLevel(el, Number.NaN);
    expect(el.style.getPropertyValue('--ds-voice-level')).toBe('0');
  });

  it('gives touch screens the grey circle by media query and by data-ds-pointer', () => {
    expect(css).toMatch(
      /@media \(hover: none\) \{\s*\.ds-round \{\s*background: var\(--ds-color-round-hover\)/,
    );
    expect(css).toMatch(
      /\[data-ds-pointer='touch'\] \.ds-round \{\s*background: var\(--ds-color-round-hover\)/,
    );
  });

  it('keeps the joining arc turning with reduced motion, more slowly', () => {
    const reduced = css.slice(
      css.indexOf('@media (prefers-reduced-motion: reduce) {\n  .ds-round--big'),
    );
    expect(reduced).toMatch(/animation-duration: 3s/);
  });

  it('draws lines in Windows high contrast', () => {
    expect(css).toMatch(/@media \(forced-colors: active\) \{\s*\.ds-round,/);
  });

  it('colours the state word by data-state', () => {
    for (const [state, token] of [
      ['talking', 'state-talking'],
      ['working', 'state-working'],
      ['restarting', 'state-waiting'],
      ['needs-you', 'danger'],
    ]) {
      expect(css).toMatch(
        new RegExp(`\\[data-state='${state}'\\][^{]*\\{\\s*color: var\\(--ds-color-${token}\\)`),
      );
    }
  });

  it('turns joining amber, on the circle and the big button', () => {
    expect(css).toMatch(/border-top-color: var\(--ds-color-ring-waiting\)/);
    expect(css).not.toMatch(/border-top-color: var\(--ds-color-(round-call|ring-talking)\)/);
  });

  it('lets the pill and the space around the bar grow with large text, and leaves room for the iPhone edge', () => {
    expect(css).toMatch(
      /min-height: max\(var\(--ds-pill-height\), calc\(var\(--ds-presence-size\) \+ var\(--ds-pill-lines\)\)\)/,
    );
    expect(css).toMatch(/env\(safe-area-inset-bottom\) \+ 14px/);
  });

  it('shows the dot only for someone who can be heard', () => {
    expect(css).toMatch(
      /\.ds-presence:not\(\[data-state='in'\], \[data-state='talking'\]\) \.ds-presence-dot \{\s*display: none/,
    );
  });

  it('makes "+4" as a button at least 44px high and 38px wide', () => {
    expect(css).toMatch(/button\.ds-pill-more \{[^}]*min-width: 38px;[^}]*min-height: 44px/);
  });

  it('gives the big button a green strong enough for its label in the call look', () => {
    expect(look).toMatch(/--ds-color-round-call: light-dark\(#15803d, #4ade80\)/);
  });
});
