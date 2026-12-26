/**
 * Tabs (vertical on the left, top on a phone). From Cept
 * packages/ui/src/components/settings/SettingsModal.tsx (.cept-settings-tabs).
 * Cept uses plain buttons; this adds the WAI-ARIA tabs pattern:
 * role=tablist/tab/tabpanel, roving tabindex, arrow keys, Home/End.
 *
 * Markup:
 *   <div class="ds-tabs" role="tablist" aria-orientation="vertical" aria-label="Settings">
 *     <button class="ds-tab" role="tab" aria-controls="panel-a" id="tab-a">A</button> ...
 *   </div>
 *   <div class="ds-tab-panel" role="tabpanel" id="panel-a" aria-labelledby="tab-a">...</div>
 */
export interface TabsOptions {
  onChange?: (tab: HTMLElement, index: number) => void;
}

export interface TabsHandle {
  select: (index: number, focus?: boolean) => void;
  destroy: () => void;
}

const NEXT_KEYS = ['ArrowDown', 'ArrowRight'];
const PREV_KEYS = ['ArrowUp', 'ArrowLeft'];

export function bindTabs(tablist: HTMLElement, options: TabsOptions = {}): TabsHandle {
  tablist.setAttribute('role', 'tablist');
  const tabs = Array.from(tablist.querySelectorAll<HTMLElement>('[role="tab"], .ds-tab'));
  const root = tablist.getRootNode() as Document | ShadowRoot;
  const panelOf = (tab: HTMLElement): HTMLElement | null => {
    const id = tab.getAttribute('aria-controls');
    return id ? root.getElementById(id) : null;
  };

  const select = (index: number, focus = false): void => {
    tabs.forEach((tab, i) => {
      const on = i === index;
      tab.setAttribute('role', 'tab');
      tab.setAttribute('aria-selected', String(on));
      tab.tabIndex = on ? 0 : -1;
      const panel = panelOf(tab);
      if (panel) {
        panel.setAttribute('role', 'tabpanel');
        panel.hidden = !on;
        if (!panel.hasAttribute('tabindex')) panel.tabIndex = 0;
      }
    });
    if (focus) tabs[index]?.focus();
    const tab = tabs[index];
    if (tab) options.onChange?.(tab, index);
  };

  const onClick = (e: Event): void => {
    const i = tabs.indexOf((e.target as HTMLElement).closest('[role="tab"]') as HTMLElement);
    if (i >= 0) select(i);
  };
  const onKeyDown = (e: KeyboardEvent): void => {
    if (e.altKey || e.ctrlKey || e.metaKey) return; // Alt/Cmd+Left etc. belong to the browser
    const current = tabs.indexOf(document.activeElement as HTMLElement);
    if (current < 0) return;
    let next = -1;
    if (NEXT_KEYS.includes(e.key)) next = (current + 1) % tabs.length;
    else if (PREV_KEYS.includes(e.key)) next = (current - 1 + tabs.length) % tabs.length;
    else if (e.key === 'Home') next = 0;
    else if (e.key === 'End') next = tabs.length - 1;
    if (next < 0) return;
    e.preventDefault();
    select(next, true);
  };

  // The CSS turns the column into a row on a phone; keep aria-orientation in step.
  const syncOrientation = (): void => {
    const dir = getComputedStyle(tablist).flexDirection;
    if (dir)
      tablist.setAttribute('aria-orientation', dir.startsWith('row') ? 'horizontal' : 'vertical');
  };

  tablist.addEventListener('click', onClick);
  tablist.addEventListener('keydown', onKeyDown);
  tablist.addEventListener('focusin', syncOrientation);
  syncOrientation();
  const initial = tabs.findIndex((t) => t.getAttribute('aria-selected') === 'true');
  select(initial >= 0 ? initial : 0);

  return {
    select,
    destroy: () => {
      tablist.removeEventListener('click', onClick);
      tablist.removeEventListener('keydown', onKeyDown);
      tablist.removeEventListener('focusin', syncOrientation);
    },
  };
}
