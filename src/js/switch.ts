/**
 * Sliding switch. From Cept packages/ui/src/components/settings/SettingsModal.tsx
 * (.cept-settings-switch, role="switch").
 *
 * Markup: <button type="button" class="ds-switch" role="switch" aria-checked="false"
 *           aria-labelledby="..."><span class="ds-switch-thumb"></span></button>
 * A native <button> already handles Space/Enter and focus; this only flips aria-checked.
 */
export interface SwitchOptions {
  onChange?: (checked: boolean) => void;
}

export function isSwitchOn(el: HTMLElement): boolean {
  return el.getAttribute('aria-checked') === 'true';
}

export function setSwitch(el: HTMLElement, checked: boolean): void {
  el.setAttribute('aria-checked', String(checked));
}

/** Wire up one switch. Returns a function that removes the listener. */
export function bindSwitch(el: HTMLElement, options: SwitchOptions = {}): () => void {
  if (!el.hasAttribute('role')) el.setAttribute('role', 'switch');
  if (!el.hasAttribute('aria-checked')) setSwitch(el, false);
  const onClick = (): void => {
    if ((el as HTMLButtonElement).disabled) return;
    const next = !isSwitchOn(el);
    setSwitch(el, next);
    options.onChange?.(next);
  };
  el.addEventListener('click', onClick);
  return () => el.removeEventListener('click', onClick);
}

/** Create a switch element (with thumb) ready to insert. */
export function createSwitch(label: string, checked = false, options: SwitchOptions = {}) {
  const el = document.createElement('button');
  el.type = 'button';
  el.className = 'ds-switch';
  el.setAttribute('role', 'switch');
  el.setAttribute('aria-label', label);
  setSwitch(el, checked);
  const thumb = document.createElement('span');
  thumb.className = 'ds-switch-thumb';
  el.append(thumb);
  bindSwitch(el, options);
  return el;
}
