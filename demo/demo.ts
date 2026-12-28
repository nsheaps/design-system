/**
 * Demo page script. Bundled to demo.bundle.js (IIFE) so index.html opens from a file.
 * Token names are read from tokens.css at build time, so the page always shows every token.
 */
import tokensCss from '../src/tokens.css' with { type: 'text' };
import {
  arrangeCircles,
  fitCircles,
  roomForCircles,
  applyTheme,
  bindBubbles,
  bindMenu,
  bindSettingsDialog,
  bindSwitch,
  bindTabs,
  createIcon,
  type IconName,
  icons,
  initToasts,
  showToast,
  showUpdateToast,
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
  panel.querySelectorAll<HTMLElement>('[data-demo-crowd]').forEach((c) => bindCrowd(panel, c));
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
  panel
    .querySelectorAll<HTMLElement>('[data-update-toast]')
    .forEach((b) => b.addEventListener('click', () => showUpdateToast('1.2.3')));
}

/** A pill in which people come and go. The user is always last. */
function bindCrowd(panel: HTMLElement, crowd: HTMLElement): void {
  const pill = crowd.querySelector<HTMLElement>('.ds-pill')!;
  const person = (n: number) => {
    const seat = document.createElement('div');
    seat.className = n ? 'ds-person' : 'ds-person ds-person--me';
    seat.dataset.person = String((n % 6) + 1);
    if (n >= 6) seat.dataset.mark = n >= 12 ? 'half' : 'hole';
    const circle = document.createElement('button');
    circle.type = 'button';
    circle.className = 'ds-presence';
    circle.dataset.state = 'in';
    const name = document.createElement('span');
    name.className = 'ds-bubble';
    name.ariaHidden = 'true';
    name.textContent = circle.ariaLabel = n ? `Person ${n}` : 'You';
    const dot = document.createElement('span');
    dot.className = 'ds-presence-dot';
    circle.append(dot);
    seat.append(circle, name);
    return seat;
  };
  const [me, ...others] = [person(0), person(1), person(2)];
  const more = document.createElement('button');
  more.type = 'button';
  more.className = 'ds-pill-more';
  const draw = () => {
    const count = others.length + 1;
    const to = fitCircles(count, roomForCircles(pill), matchMedia('(max-width: 40rem)').matches);
    const left = count - to.places;
    const seen = others.slice(0, left ? to.places - 2 : undefined);
    more.textContent = `+${left + 1}`;
    more.ariaLabel = `${left + 1} more people`;
    arrangeCircles(pill, [...seen, ...(left ? [more] : []), me!], to);
  };
  panel.querySelector('[data-demo-come]')!.addEventListener('click', () => {
    others.push(person(others.length + 1));
    draw();
  });
  panel.querySelector('[data-demo-go]')!.addEventListener('click', () => {
    others.pop();
    draw();
  });
  addEventListener('resize', draw);
  draw();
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
