/**
 * Behaviour for the call bar (components.css "Call bar").
 *
 * Speech bubbles show by CSS on hover and keyboard focus. bindBubbles() adds the one thing
 * CSS can't: Escape hides the bubble that is showing (WCAG 1.4.13), until the pointer
 * leaves its button or the focus moves on.
 */

const HIDDEN = 'hidden';

function owner(target: EventTarget | null, root: HTMLElement): HTMLElement | null {
  for (let el = target instanceof Element ? target : null; el && root.contains(el);) {
    if (el instanceof HTMLElement && el.querySelector(':scope > .ds-bubble')) return el;
    el = el.parentElement;
  }
  return null;
}

export interface BubblesHandle {
  destroy(): void;
}

export function bindBubbles(root: HTMLElement): BubblesHandle {
  let hovered: HTMLElement | null = null;

  const reset = (el: HTMLElement | null) => {
    if (el?.dataset.dsBubble === HIDDEN) delete el.dataset.dsBubble;
  };
  const onOver = (e: PointerEvent) => {
    const el = owner(e.target, root);
    if (el !== hovered) {
      reset(hovered);
      hovered = el;
    }
  };
  const onLeave = () => {
    reset(hovered);
    hovered = null;
  };
  const onFocusOut = (e: FocusEvent) => reset(owner(e.target, root));
  const onKey = (e: KeyboardEvent) => {
    if (e.key !== 'Escape') return;
    for (const el of [hovered, owner(document.activeElement, root)]) {
      if (el && el.dataset.dsBubble !== 'shown') el.dataset.dsBubble = HIDDEN;
    }
  };

  root.addEventListener('pointerover', onOver);
  root.addEventListener('pointerleave', onLeave);
  root.addEventListener('focusout', onFocusOut);
  document.addEventListener('keydown', onKey);
  return {
    destroy() {
      root.removeEventListener('pointerover', onOver);
      root.removeEventListener('pointerleave', onLeave);
      root.removeEventListener('focusout', onFocusOut);
      document.removeEventListener('keydown', onKey);
    },
  };
}

/** How loud someone is, 0 (silent) to 1: the dot in their circle grows with it. */
export function setVoiceLevel(presence: HTMLElement, level: number): void {
  const v = Number.isFinite(level) ? Math.min(1, Math.max(0, level)) : 0;
  presence.style.setProperty('--ds-voice-level', String(v));
}
