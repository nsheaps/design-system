/**
 * Toasts. From Cept packages/ui/src/components/shared/Toast.tsx (+ toast-styles.css)
 * and the update toast in packages/web/src/UpdateToast.tsx.
 *
 * Screen readers: one live region is created up front and kept in the page, so new
 * toasts are announced (a region added together with its text is often missed).
 * Error toasts carry role="alert" so they are announced at once. Auto-dismiss pauses on hover and keyboard focus.
 */
export type ToastType = 'info' | 'success' | 'warning' | 'error';

export interface ToastOptions {
  type?: ToastType;
  /** ms before auto-dismiss; 0 keeps it until dismissed. Cept: 5000. */
  duration?: number;
}

const regions = new WeakMap<Document, HTMLElement>();

function getRegion(doc: Document = document): HTMLElement {
  const existing = regions.get(doc);
  if (existing?.isConnected) return existing;
  const el = doc.createElement('div');
  el.className = 'ds-toast-region';
  el.setAttribute('role', 'status');
  el.setAttribute('aria-live', 'polite');
  el.setAttribute('aria-relevant', 'additions');
  regions.set(doc, el);
  return el;
}

/** The open modal <dialog>, if any (`:modal` throws in engines that lack it). */
function openModal(doc: Document): HTMLElement | null {
  try {
    return doc.querySelector<HTMLElement>('dialog:modal');
  } catch {
    return null;
  }
}

/**
 * A modal <dialog> sits in the top layer and makes the rest of the page inert, so a toast
 * in <body> would be dimmed and unclickable under it. In Cept toasts sit above the settings
 * window, so while a modal is open the toast goes inside it, and back to <body> on close.
 */
function placeIn(el: HTMLElement, doc: Document): void {
  const host = openModal(doc) ?? doc.body;
  if (el.parentElement === host) return;
  host.append(el);
  if (host !== doc.body) {
    host.addEventListener('close', () => doc.body.append(el), { once: true });
  }
}

/** Call once at start-up so the live regions exist before the first toast. */
export function initToasts(doc: Document = document): void {
  placeIn(getRegion(doc), doc);
}

function closeIcon(doc: Document): SVGSVGElement {
  const ns = 'http://www.w3.org/2000/svg';
  const svg = doc.createElementNS(ns, 'svg');
  svg.setAttribute('width', '12');
  svg.setAttribute('height', '12');
  svg.setAttribute('viewBox', '0 0 16 16');
  svg.setAttribute('fill', 'none');
  svg.setAttribute('stroke', 'currentColor');
  svg.setAttribute('stroke-width', '2');
  svg.setAttribute('aria-hidden', 'true');
  const path = doc.createElementNS(ns, 'path');
  path.setAttribute('d', 'M4 4l8 8M12 4l-8 8');
  svg.append(path);
  return svg;
}

/** Timer that stops while the pointer or focus is inside `el`. */
function pausableTimer(el: HTMLElement, ms: number, done: () => void): () => void {
  if (ms <= 0) return () => {};
  let remaining = ms;
  let started = Date.now();
  let id: ReturnType<typeof setTimeout> | undefined = setTimeout(done, remaining);
  const pause = (): void => {
    if (id === undefined) return;
    clearTimeout(id);
    id = undefined;
    remaining -= Date.now() - started;
  };
  const resume = (): void => {
    if (id !== undefined || el.matches(':hover') || el.contains(document.activeElement)) return;
    started = Date.now();
    id = setTimeout(done, Math.max(remaining, 1000));
  };
  el.addEventListener('pointerenter', pause);
  el.addEventListener('focusin', pause);
  el.addEventListener('pointerleave', resume);
  el.addEventListener('focusout', resume);
  return () => clearTimeout(id);
}

/** Show a toast. Returns a function that dismisses it. */
export function showToast(text: string, options: ToastOptions = {}): () => void {
  const { type = 'info', duration = 5000 } = options;
  const doc = document;
  const region = getRegion(doc);
  const toast = doc.createElement('div');
  toast.className = `ds-toast ds-toast--${type}`;
  if (type === 'error') toast.setAttribute('role', 'alert');
  const span = doc.createElement('span');
  span.className = 'ds-toast-text';
  span.textContent = text;
  const close = doc.createElement('button');
  close.type = 'button';
  close.className = 'ds-toast-close';
  close.setAttribute('aria-label', 'Dismiss');
  close.append(closeIcon(doc));
  toast.append(span, close);

  let stop = (): void => {};
  const dismiss = (): void => {
    stop();
    toast.remove();
  };
  close.addEventListener('click', dismiss);
  placeIn(region, doc);
  region.append(toast);
  stop = pausableTimer(toast, duration, dismiss);
  return dismiss;
}

export interface UpdateToastOptions {
  /** Text shown; default "App updated to v{version}" as in Cept. */
  text?: string;
  /** Cept: 6000 */
  duration?: number;
  onDismiss?: () => void;
}

/** The centred "App updated to vX" pill. Returns a function that dismisses it. */
export function showUpdateToast(version: string, options: UpdateToastOptions = {}): () => void {
  const { duration = 6000, onDismiss } = options;
  const doc = document;
  const el = doc.createElement('div');
  el.className = 'ds-update-toast';
  el.setAttribute('role', 'status');
  el.setAttribute('aria-live', 'polite');
  const span = doc.createElement('span');
  const close = doc.createElement('button');
  close.type = 'button';
  close.className = 'ds-toast-close';
  close.setAttribute('aria-label', 'Dismiss notification');
  close.textContent = '×';
  el.append(span, close);
  placeIn(el, doc);
  // Insert the text after the region exists so it is announced.
  requestAnimationFrame(() => {
    span.textContent = options.text ?? `App updated to v${version}`;
    el.classList.add('is-shown');
  });

  let stop = (): void => {};
  let gone = false;
  const dismiss = (): void => {
    if (gone) return;
    gone = true;
    stop();
    el.classList.remove('is-shown');
    const ms = parseFloat(getComputedStyle(el).transitionDuration) * 1000 || 0;
    setTimeout(() => {
      el.remove();
      onDismiss?.();
    }, ms);
  };
  close.addEventListener('click', dismiss);
  stop = pausableTimer(el, duration, dismiss);
  return dismiss;
}
