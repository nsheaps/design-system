/**
 * Menu button. From Cept packages/ui/src/components/app-menu/ (.cept-app-menu*).
 * WAI-ARIA menu button pattern: Enter/Space (native click)/ArrowDown open and focus the first item,
 * ArrowUp opens on the last, arrows/Home/End move, Escape closes and returns focus,
 * Tab or a click outside closes.
 *
 * Markup:
 *   <div class="ds-menu-wrapper">
 *     <button class="ds-btn ds-btn--icon" aria-label="More" aria-controls="m1">…</button>
 *     <div class="ds-menu" id="m1" role="menu" hidden>
 *       <button class="ds-menu-item" role="menuitem">Settings</button>
 *       <div class="ds-menu-divider" role="separator"></div>
 *       <button class="ds-menu-item ds-menu-item--danger" role="menuitem">Delete</button>
 *     </div>
 *   </div>
 * Disable an item with aria-disabled="true" (stays focusable, as the pattern asks).
 */
export interface MenuOptions {
  onSelect?: (item: HTMLElement) => void;
}

export interface MenuHandle {
  open: (focus?: 'first' | 'last') => void;
  close: (returnFocus?: boolean) => void;
  destroy: () => void;
}

export function bindMenu(
  trigger: HTMLElement,
  menu: HTMLElement,
  options: MenuOptions = {},
): MenuHandle {
  menu.setAttribute('role', 'menu');
  trigger.setAttribute('aria-haspopup', 'menu');
  trigger.setAttribute('aria-expanded', 'false');
  if (menu.id) trigger.setAttribute('aria-controls', menu.id);
  menu.hidden = true;

  const items = (): HTMLElement[] =>
    Array.from(menu.querySelectorAll<HTMLElement>('[role="menuitem"], .ds-menu-item'));
  const isOpen = (): boolean => !menu.hidden;

  const focusAt = (i: number): void => {
    const list = items();
    if (list.length === 0) return;
    const idx = (i + list.length) % list.length;
    list.forEach((el, n) => (el.tabIndex = n === idx ? 0 : -1));
    list[idx]?.focus();
  };

  const open = (focus: 'first' | 'last' = 'first'): void => {
    items().forEach((el) => {
      el.setAttribute('role', 'menuitem');
      el.tabIndex = -1;
    });
    menu.hidden = false;
    trigger.setAttribute('aria-expanded', 'true');
    focusAt(focus === 'first' ? 0 : items().length - 1);
    document.addEventListener('pointerdown', onOutside, true);
  };

  const close = (returnFocus = true): void => {
    if (!isOpen()) return;
    menu.hidden = true;
    trigger.setAttribute('aria-expanded', 'false');
    document.removeEventListener('pointerdown', onOutside, true);
    if (returnFocus) trigger.focus();
  };

  function onOutside(e: Event): void {
    const t = e.target as Node;
    if (!menu.contains(t) && !trigger.contains(t)) close(false);
  }

  const onTriggerClick = (): void => (isOpen() ? close() : open());
  const onTriggerKey = (e: KeyboardEvent): void => {
    if (e.altKey || e.ctrlKey || e.metaKey) return; // leave browser and system shortcuts alone
    // Enter/Space reach onTriggerClick as a native button click, so they are not handled
    // here (handling them too would open then close the menu in Firefox).
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      open('first');
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      open('last');
    }
  };

  const activate = (item: HTMLElement): void => {
    if (!isOpen()) return; // Space fires keydown and click; act once
    if (item.getAttribute('aria-disabled') === 'true') return;
    close();
    options.onSelect?.(item);
  };

  const onMenuKey = (e: KeyboardEvent): void => {
    if (e.altKey || e.ctrlKey || e.metaKey) return;
    const list = items();
    const i = list.indexOf(document.activeElement as HTMLElement);
    switch (e.key) {
      case 'ArrowDown':
        focusAt(i + 1);
        break;
      case 'ArrowUp':
        focusAt(i - 1);
        break;
      case 'Home':
        focusAt(0);
        break;
      case 'End':
        focusAt(list.length - 1);
        break;
      case 'Escape':
        close();
        break;
      case 'Tab':
        close(false);
        return; // let focus move on
      case 'Enter':
      case ' ':
        if (list[i]) activate(list[i]);
        break;
      default:
        return;
    }
    e.preventDefault();
  };

  const onMenuClick = (e: Event): void => {
    const item = (e.target as HTMLElement).closest<HTMLElement>('[role="menuitem"]');
    if (item) activate(item);
  };

  trigger.addEventListener('click', onTriggerClick);
  trigger.addEventListener('keydown', onTriggerKey);
  menu.addEventListener('keydown', onMenuKey);
  menu.addEventListener('click', onMenuClick);

  return {
    open,
    close,
    destroy: () => {
      close(false);
      trigger.removeEventListener('click', onTriggerClick);
      trigger.removeEventListener('keydown', onTriggerKey);
      menu.removeEventListener('keydown', onMenuKey);
      menu.removeEventListener('click', onMenuClick);
    },
  };
}
