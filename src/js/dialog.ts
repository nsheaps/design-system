/**
 * Settings window. From Cept packages/ui/src/components/settings/SettingsModal.tsx
 * (overlay + dialog + header with close button + tabs on the left).
 *
 * Built on native <dialog>.showModal(): the browser supplies the backdrop, keeps
 * focus inside, makes the page behind inert, closes on Escape, and returns focus
 * to the opener. This adds: close buttons ([data-ds-close]), click on the backdrop
 * closes (as Cept's overlay does), and wires the tabs inside.
 *
 * Markup: see demo/index.html (#settings).
 */
import { bindTabs, type TabsHandle } from './tabs';

export interface SettingsDialogHandle {
  open: () => void;
  close: () => void;
  tabs: TabsHandle | null;
  destroy: () => void;
}

export function bindSettingsDialog(
  dialog: HTMLDialogElement,
  options: { onClose?: () => void } = {},
): SettingsDialogHandle {
  const tablist = dialog.querySelector<HTMLElement>('.ds-tabs, [role="tablist"]');
  const tabs = tablist ? bindTabs(tablist) : null;

  const onClick = (e: MouseEvent): void => {
    const target = e.target as HTMLElement;
    // A click whose target is the <dialog> itself landed on the backdrop.
    if (target === dialog || target.closest('[data-ds-close]')) dialog.close();
  };
  const onClose = (): void => options.onClose?.();

  dialog.addEventListener('click', onClick);
  dialog.addEventListener('close', onClose);

  return {
    open: () => {
      if (!dialog.open) dialog.showModal();
    },
    close: () => dialog.close(),
    tabs,
    destroy: () => {
      tabs?.destroy();
      dialog.removeEventListener('click', onClick);
      dialog.removeEventListener('close', onClose);
    },
  };
}
