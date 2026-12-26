(() => {
  // src/tokens.css
  var tokens_default = `/*
 * nsheaps design tokens, taken from Cept (https://github.com/nsheaps/cept, MIT).
 * Values come from packages/ui/src/components/{settings,app-menu,shared,sidebar}/*.css,
 * where Cept hard-codes them per component with a \`.dark\` override.
 *
 * Theme: every colour uses light-dark(), so one declaration covers both themes.
 *   - default: follows the OS (prefers-color-scheme)
 *   - force:   class "dark" / "light" (Cept's convention) or data-theme="dark|light"
 *              on <html> or on any element (themes can be nested, e.g. a demo panel).
 */

:root {
  color-scheme: light dark;

  /* ---------- Colour: surfaces ---------- */
  --ds-color-bg-page: light-dark(#ffffff, #111827); /* app shell: Tailwind white / gray-900 */
  --ds-color-bg: light-dark(#ffffff, #1e1e1e); /* dialog, sidebar */
  --ds-color-bg-subtle: light-dark(#fbfbfa, #1e1e1e); /* sidebar */
  --ds-color-bg-raised: light-dark(#ffffff, #262626); /* menu, popover */
  --ds-color-bg-muted: light-dark(#f3f4f6, #333333); /* secondary button, badge */
  --ds-color-bg-muted-hover: light-dark(#e5e7eb, #404040);
  --ds-color-bg-hover: light-dark(rgba(0, 0, 0, 0.04), rgba(255, 255, 255, 0.06));
  --ds-color-bg-active: light-dark(
    rgba(0, 0, 0, 0.06),
    rgba(255, 255, 255, 0.1)
  ); /* selected tab */
  --ds-color-bg-icon-hover: light-dark(
    rgba(0, 0, 0, 0.06),
    rgba(255, 255, 255, 0.06)
  ); /* close, menu trigger */
  --ds-color-overlay: rgba(0, 0, 0, 0.4);

  /* ---------- Colour: text ---------- */
  --ds-color-text: light-dark(#111827, #e5e5e5); /* headings, names */
  --ds-color-text-secondary: light-dark(#374151, #d4d4d8); /* menu items, buttons */
  --ds-color-text-muted: light-dark(#6b7280, #a1a1aa); /* tabs, body copy */
  --ds-color-text-subtle: light-dark(#9ca3af, #71717a); /* descriptions, section titles */

  /* ---------- Colour: lines ---------- */
  --ds-color-border: light-dark(#e5e7eb, #333333);
  --ds-color-border-strong: light-dark(#e5e7eb, #404040); /* menu, button borders */

  /* ---------- Colour: accent + status ---------- */
  --ds-color-accent: #3b82f6; /* switch on (same in both themes in Cept) */
  --ds-color-accent-hover: #2563eb;
  --ds-color-on-accent: #ffffff;
  --ds-color-focus: light-dark(#2563eb, #60a5fa);
  --ds-color-switch-off: light-dark(#d1d5db, #525252);
  --ds-color-switch-thumb: #ffffff;

  --ds-color-danger: light-dark(#dc2626, #ef4444);
  --ds-color-danger-hover-bg: light-dark(#fef2f2, rgba(239, 68, 68, 0.1));
  --ds-color-danger-border: light-dark(#fecaca, rgba(239, 68, 68, 0.3));
  --ds-color-success: #16a34a; /* "Saved" indicator */

  /* Toast status colours (Cept shared/toast-styles.css) */
  --ds-color-info-bg: light-dark(#eff6ff, #1e293b);
  --ds-color-info-border: light-dark(#bfdbfe, #334155);
  --ds-color-info-text: light-dark(#1e40af, #93c5fd);
  --ds-color-success-bg: light-dark(#f0fdf4, #14291e);
  --ds-color-success-border: light-dark(#bbf7d0, #22543d);
  --ds-color-success-text: light-dark(#166534, #86efac);
  --ds-color-warning-bg: light-dark(#fffbeb, #2b2111);
  --ds-color-warning-border: light-dark(#fde68a, #5c4313);
  --ds-color-warning-text: light-dark(#92400e, #fcd34d);
  --ds-color-error-bg: light-dark(#fef2f2, #2d1515);
  --ds-color-error-border: light-dark(#fecaca, #4c1d1d);
  --ds-color-error-text: light-dark(#991b1b, #fca5a5);

  /* Update toast (Cept web/UpdateToast.tsx): dark pill in both themes */
  --ds-color-inverse-bg: #1a1a2e;
  --ds-color-inverse-text: #e0e0e0;
  --ds-color-inverse-muted: #888888;

  /* ---------- Spacing (rem; Cept uses 0.125rem steps) ---------- */
  --ds-space-0: 0;
  --ds-space-px: 2px;
  --ds-space-1: 0.25rem; /* 4px */
  --ds-space-1-5: 0.375rem; /* 6px */
  --ds-space-2: 0.5rem; /* 8px */
  --ds-space-2-5: 0.625rem; /* 10px */
  --ds-space-3: 0.75rem; /* 12px */
  --ds-space-4: 1rem; /* 16px */
  --ds-space-5: 1.25rem; /* 20px */
  --ds-space-6: 1.5rem; /* 24px */
  --ds-space-8: 2rem; /* 32px */

  /* ---------- Type ---------- */
  /* Tailwind's default sans list (Cept's app font) */
  --ds-font-sans:
    ui-sans-serif, system-ui, sans-serif, 'Apple Color Emoji', 'Segoe UI Emoji', 'Segoe UI Symbol',
    'Noto Color Emoji';
  /* The update toast's own list (UpdateToast.tsx) */
  --ds-font-system: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
  --ds-font-mono: ui-monospace, SFMono-Regular, 'SF Mono', Menlo, Consolas, monospace;
  --ds-text-2xs: 0.625rem; /* 10px badge */
  --ds-text-xs: 0.75rem; /* 12px descriptions, section titles */
  --ds-text-sm: 0.8125rem; /* 13px buttons, tabs, menu items, toast */
  --ds-text-base: 0.875rem; /* 14px setting names, body */
  --ds-text-md: 1rem; /* 16px dialog title */
  --ds-text-lg: 1.25rem; /* 20px */
  --ds-weight-normal: 400;
  --ds-weight-medium: 500;
  --ds-weight-semibold: 600;
  --ds-weight-bold: 700;
  --ds-leading-tight: 1.25;
  --ds-leading-normal: 1.4; /* toast */
  --ds-leading-base: 1.5; /* Tailwind default: body, buttons */
  --ds-tracking-caps: 0.05em; /* uppercase section titles + badges */

  /* ---------- Radius ---------- */
  --ds-radius-sm: 4px; /* buttons, tabs, menu items */
  --ds-radius-md: 6px; /* menu, primary button */
  --ds-radius-lg: 8px; /* toast */
  --ds-radius-xl: 10px; /* dialog */
  --ds-radius-full: 9999px;

  /* ---------- Shadow ---------- */
  --ds-shadow-xs: 0 1px 3px rgba(0, 0, 0, 0.15); /* switch thumb */
  --ds-shadow-sm: 0 2px 8px rgba(0, 0, 0, 0.12); /* toast */
  /* light-dark() takes colours only, so it goes inside the shadow */
  --ds-shadow-md: 0 4px 16px light-dark(rgba(0, 0, 0, 0.12), rgba(0, 0, 0, 0.4)); /* menu */
  --ds-shadow-lg: 0 8px 32px rgba(0, 0, 0, 0.2); /* dialog */
  --ds-shadow-inverse: 0 4px 12px rgba(0, 0, 0, 0.3); /* update toast */

  /* ---------- Motion ---------- */
  --ds-duration-fast: 0.12s; /* tab hover */
  --ds-duration-base: 0.15s; /* button hover */
  --ds-duration-slow: 0.2s; /* switch, toast in */
  --ds-duration-slower: 0.3s; /* update toast in/out */
  --ds-ease-out: ease-out;
  --ds-ease: ease;

  /* ---------- Layers ---------- */
  --ds-z-menu: 100;
  --ds-z-dialog: 200;
  --ds-z-toast: 10000;
  --ds-z-update-toast: 9999;

  /* ---------- Call page (new, not from Cept) ----------
   * Defaults keep the look above; src/looks/call.css sets the old call page's values. */
  --ds-color-call: #15803d; /* main action: Call, Hold to talk (white text 5:1) */
  --ds-color-call-hover: #166534;
  --ds-color-on-call: #ffffff;
  --ds-color-hangup: #dc2626;
  --ds-color-hangup-hover: #b91c1c;
  --ds-color-on-hangup: #ffffff;
  /* State words under a participant (15px text: 4.5:1 on page and box) */
  --ds-color-state-talking: light-dark(#15803d, #4ade80);
  --ds-color-state-working: light-dark(#1d4ed8, #60a5fa);
  --ds-color-state-waiting: light-dark(#a15c00, #fbbf24); /* compacting, joining, waiting */
  /* Rings around a participant (3:1 is enough for a ring, not for text) */
  --ds-color-ring-talking: light-dark(#15803d, #4ade80);
  --ds-color-ring-waiting: light-dark(#d97706, #fbbf24);
  --ds-color-ring-track: light-dark(#e5e7eb, #404040); /* second colour of a turning ring */
  /* Sliding switch */
  --ds-switch-width: 36px;
  --ds-switch-height: 20px;
  --ds-switch-thumb: 16px;
  /* Chat messages: a spoken message has a tinted fill */
  --ds-color-msg-said-bg: light-dark(#e8eef7, #253041);
  /* Quiet text inside a bubble: 4.5:1 or more on the said tint (text-muted is 4.15 there) */
  --ds-color-msg-muted: light-dark(#4b5563, #a1a1aa);
  /* Text links (4.5:1 or more on page and box) */
  --ds-color-link: light-dark(#1d4ed8, #7cb4fb); /* 4.5:1+ also on the said tint */
  /* Slider: the input is 44px high for a finger; track and thumb are drawn inside */
  --ds-slider-hit: 44px;
  --ds-slider-track-height: 6px;
  --ds-slider-thumb: 20px;
  --ds-slider-mark-height: 14px; /* the default's mark, taller than the track */
  /* Tabs */
  --ds-tab-min-height: 0;
  --ds-color-tab-selected-border: transparent;
  /* Focus ring */
  --ds-focus-width: 2px;
  --ds-focus-offset: 2px;
  /* Large call controls: Call, Hang up, Mute, Play sound */
  --ds-control-height: 44px;
  --ds-control-radius: var(--ds-radius-full);
  --ds-control-padding-x: var(--ds-space-4);
  --ds-control-weight: var(--ds-weight-medium);
  --ds-talk-height: 64px; /* Hold to talk */
  --ds-icon-btn-size: 28px; /* close, menu trigger */
  --ds-opacity-disabled: 0.45;
  --ds-radius-panel: var(--ds-radius-xl); /* framed box, e.g. the chat */
}

/*
 * Tokens made from other tokens. They are declared again on every look, because a
 * var() inside a custom property is resolved where it is declared: declared only on
 * :root, they would keep the default values inside [data-ds-look].
 */
:root,
[data-ds-look] {
  --ds-color-switch-on: var(--ds-color-accent);
  --ds-color-inverted-bg: var(--ds-color-text); /* Unmute, Hold to talk while held */
  --ds-color-inverted-text: var(--ds-color-bg-page);
  --ds-color-state-idle: var(--ds-color-text-muted); /* idle, muted */
  --ds-control-font-size: var(--ds-text-base);
  --ds-talk-font-size: var(--ds-text-lg);
  --ds-icon-btn-radius: var(--ds-radius-sm);
  --ds-radius-dialog: var(--ds-radius-xl); /* corners of a window */
  --ds-radius-msg: var(--ds-radius-panel);
  --ds-color-msg-agent-bg: var(--ds-color-bg);
  --ds-color-msg-agent-border: var(--ds-color-border-strong);
  --ds-color-msg-typed-bg: var(--ds-color-bg);
  --ds-color-msg-typed-border: var(--ds-color-text-muted); /* 4.5:1, so the outline is seen */
  --ds-color-msg-interim: var(--ds-color-msg-muted); /* still coming in: grey, italic */
  --ds-color-msg-jump: var(--ds-color-focus); /* frame after a link led to a message */
  --ds-tab-radius: var(--ds-radius-sm);
  --ds-tab-weight: var(--ds-weight-normal);
  --ds-tab-selected-weight: var(--ds-weight-medium);
  --ds-color-tab-hover-text: var(--ds-color-text-secondary);
  --ds-color-tab-hover-bg: var(--ds-color-bg-hover);
  --ds-color-tab-selected-bg: var(--ds-color-bg-active);
  --ds-color-slider-fill: var(--ds-color-accent);
  --ds-color-slider-track: var(--ds-color-text-subtle); /* darker than the switch's grey */
  --ds-color-slider-thumb: var(--ds-color-accent);
  --ds-color-slider-thumb-ring: var(--ds-color-bg);
  --ds-color-slider-mark: var(--ds-color-text-muted);
}

@media (prefers-reduced-motion: reduce) {
  :root {
    --ds-duration-fast: 0s;
    --ds-duration-base: 0s;
    --ds-duration-slow: 0s;
    --ds-duration-slower: 0s;
  }
}

.dark,
[data-theme='dark'] {
  color-scheme: dark;
}

.light,
[data-theme='light'] {
  color-scheme: light;
}
`;

  // src/js/switch.ts
  function isSwitchOn(el) {
    return el.getAttribute("aria-checked") === "true";
  }
  function setSwitch(el, checked) {
    el.setAttribute("aria-checked", String(checked));
  }
  function bindSwitch(el, options = {}) {
    if (!el.hasAttribute("role"))
      el.setAttribute("role", "switch");
    if (!el.hasAttribute("aria-checked"))
      setSwitch(el, false);
    const onClick = () => {
      if (el.disabled)
        return;
      const next = !isSwitchOn(el);
      setSwitch(el, next);
      options.onChange?.(next);
    };
    el.addEventListener("click", onClick);
    return () => el.removeEventListener("click", onClick);
  }
  // src/js/tabs.ts
  var NEXT_KEYS = ["ArrowDown", "ArrowRight"];
  var PREV_KEYS = ["ArrowUp", "ArrowLeft"];
  function bindTabs(tablist, options = {}) {
    tablist.setAttribute("role", "tablist");
    const tabs = Array.from(tablist.querySelectorAll('[role="tab"], .ds-tab'));
    const root = tablist.getRootNode();
    const panelOf = (tab) => {
      const id = tab.getAttribute("aria-controls");
      return id ? root.getElementById(id) : null;
    };
    const select = (index, focus = false) => {
      tabs.forEach((tab, i) => {
        const on = i === index;
        tab.setAttribute("role", "tab");
        tab.setAttribute("aria-selected", String(on));
        tab.tabIndex = on ? 0 : -1;
        const panel = panelOf(tab);
        if (panel) {
          panel.setAttribute("role", "tabpanel");
          panel.hidden = !on;
          if (!panel.hasAttribute("tabindex"))
            panel.tabIndex = 0;
        }
      });
      if (focus)
        tabs[index]?.focus();
      const tab = tabs[index];
      if (tab)
        options.onChange?.(tab, index);
    };
    const onClick = (e) => {
      const i = tabs.indexOf(e.target.closest('[role="tab"]'));
      if (i >= 0)
        select(i);
    };
    const onKeyDown = (e) => {
      const current = tabs.indexOf(document.activeElement);
      if (current < 0)
        return;
      let next = -1;
      if (NEXT_KEYS.includes(e.key))
        next = (current + 1) % tabs.length;
      else if (PREV_KEYS.includes(e.key))
        next = (current - 1 + tabs.length) % tabs.length;
      else if (e.key === "Home")
        next = 0;
      else if (e.key === "End")
        next = tabs.length - 1;
      if (next < 0)
        return;
      e.preventDefault();
      select(next, true);
    };
    const syncOrientation = () => {
      const dir = getComputedStyle(tablist).flexDirection;
      if (dir)
        tablist.setAttribute("aria-orientation", dir.startsWith("row") ? "horizontal" : "vertical");
    };
    tablist.addEventListener("click", onClick);
    tablist.addEventListener("keydown", onKeyDown);
    tablist.addEventListener("focusin", syncOrientation);
    syncOrientation();
    const initial = tabs.findIndex((t) => t.getAttribute("aria-selected") === "true");
    select(initial >= 0 ? initial : 0);
    return {
      select,
      destroy: () => {
        tablist.removeEventListener("click", onClick);
        tablist.removeEventListener("keydown", onKeyDown);
        tablist.removeEventListener("focusin", syncOrientation);
      }
    };
  }
  // src/js/menu.ts
  function bindMenu(trigger, menu, options = {}) {
    menu.setAttribute("role", "menu");
    trigger.setAttribute("aria-haspopup", "menu");
    trigger.setAttribute("aria-expanded", "false");
    if (menu.id)
      trigger.setAttribute("aria-controls", menu.id);
    menu.hidden = true;
    const items = () => Array.from(menu.querySelectorAll('[role="menuitem"], .ds-menu-item'));
    const isOpen = () => !menu.hidden;
    const focusAt = (i) => {
      const list = items();
      if (list.length === 0)
        return;
      const idx = (i + list.length) % list.length;
      list.forEach((el, n) => el.tabIndex = n === idx ? 0 : -1);
      list[idx]?.focus();
    };
    const open = (focus = "first") => {
      items().forEach((el) => {
        el.setAttribute("role", "menuitem");
        el.tabIndex = -1;
      });
      menu.hidden = false;
      trigger.setAttribute("aria-expanded", "true");
      focusAt(focus === "first" ? 0 : items().length - 1);
      document.addEventListener("pointerdown", onOutside, true);
    };
    const close = (returnFocus = true) => {
      if (!isOpen())
        return;
      menu.hidden = true;
      trigger.setAttribute("aria-expanded", "false");
      document.removeEventListener("pointerdown", onOutside, true);
      if (returnFocus)
        trigger.focus();
    };
    function onOutside(e) {
      const t = e.target;
      if (!menu.contains(t) && !trigger.contains(t))
        close(false);
    }
    const onTriggerClick = () => isOpen() ? close() : open();
    const onTriggerKey = (e) => {
      if (e.key === "ArrowDown") {
        e.preventDefault();
        open("first");
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        open("last");
      }
    };
    const activate = (item) => {
      if (!isOpen())
        return;
      if (item.getAttribute("aria-disabled") === "true")
        return;
      close();
      options.onSelect?.(item);
    };
    const onMenuKey = (e) => {
      const list = items();
      const i = list.indexOf(document.activeElement);
      switch (e.key) {
        case "ArrowDown":
          focusAt(i + 1);
          break;
        case "ArrowUp":
          focusAt(i - 1);
          break;
        case "Home":
          focusAt(0);
          break;
        case "End":
          focusAt(list.length - 1);
          break;
        case "Escape":
          close();
          break;
        case "Tab":
          close(false);
          return;
        case "Enter":
        case " ":
          if (list[i])
            activate(list[i]);
          break;
        default:
          return;
      }
      e.preventDefault();
    };
    const onMenuClick = (e) => {
      const item = e.target.closest('[role="menuitem"]');
      if (item)
        activate(item);
    };
    trigger.addEventListener("click", onTriggerClick);
    trigger.addEventListener("keydown", onTriggerKey);
    menu.addEventListener("keydown", onMenuKey);
    menu.addEventListener("click", onMenuClick);
    return {
      open,
      close,
      destroy: () => {
        close(false);
        trigger.removeEventListener("click", onTriggerClick);
        trigger.removeEventListener("keydown", onTriggerKey);
        menu.removeEventListener("keydown", onMenuKey);
        menu.removeEventListener("click", onMenuClick);
      }
    };
  }
  // src/js/toast.ts
  var regions = new WeakMap;
  function getRegion(doc = document) {
    const existing = regions.get(doc);
    if (existing?.isConnected)
      return existing;
    const el = doc.createElement("div");
    el.className = "ds-toast-region";
    el.setAttribute("role", "status");
    el.setAttribute("aria-live", "polite");
    el.setAttribute("aria-relevant", "additions");
    regions.set(doc, el);
    return el;
  }
  function openModal(doc) {
    try {
      return doc.querySelector("dialog:modal");
    } catch {
      return null;
    }
  }
  function placeIn(el, doc) {
    const host = openModal(doc) ?? doc.body;
    if (el.parentElement === host)
      return;
    host.append(el);
    if (host !== doc.body) {
      host.addEventListener("close", () => doc.body.append(el), { once: true });
    }
  }
  function initToasts(doc = document) {
    placeIn(getRegion(doc), doc);
  }
  function closeIcon(doc) {
    const ns = "http://www.w3.org/2000/svg";
    const svg = doc.createElementNS(ns, "svg");
    svg.setAttribute("width", "12");
    svg.setAttribute("height", "12");
    svg.setAttribute("viewBox", "0 0 16 16");
    svg.setAttribute("fill", "none");
    svg.setAttribute("stroke", "currentColor");
    svg.setAttribute("stroke-width", "2");
    svg.setAttribute("aria-hidden", "true");
    const path = doc.createElementNS(ns, "path");
    path.setAttribute("d", "M4 4l8 8M12 4l-8 8");
    svg.append(path);
    return svg;
  }
  function pausableTimer(el, ms, done) {
    if (ms <= 0)
      return () => {};
    let remaining = ms;
    let started = Date.now();
    let id = setTimeout(done, remaining);
    const pause = () => {
      if (id === undefined)
        return;
      clearTimeout(id);
      id = undefined;
      remaining -= Date.now() - started;
    };
    const resume = () => {
      if (id !== undefined || el.matches(":hover") || el.contains(document.activeElement))
        return;
      started = Date.now();
      id = setTimeout(done, Math.max(remaining, 1000));
    };
    el.addEventListener("pointerenter", pause);
    el.addEventListener("focusin", pause);
    el.addEventListener("pointerleave", resume);
    el.addEventListener("focusout", resume);
    return () => clearTimeout(id);
  }
  function showToast(text, options = {}) {
    const { type = "info", duration = 5000 } = options;
    const doc = document;
    const region = getRegion(doc);
    const toast = doc.createElement("div");
    toast.className = `ds-toast ds-toast--${type}`;
    if (type === "error")
      toast.setAttribute("role", "alert");
    const span = doc.createElement("span");
    span.className = "ds-toast-text";
    span.textContent = text;
    const close = doc.createElement("button");
    close.type = "button";
    close.className = "ds-toast-close";
    close.setAttribute("aria-label", "Dismiss");
    close.append(closeIcon(doc));
    toast.append(span, close);
    let stop = () => {};
    const dismiss = () => {
      stop();
      toast.remove();
    };
    close.addEventListener("click", dismiss);
    placeIn(region, doc);
    region.append(toast);
    stop = pausableTimer(toast, duration, dismiss);
    return dismiss;
  }
  function showUpdateToast(version, options = {}) {
    const { duration = 6000, onDismiss } = options;
    const doc = document;
    const el = doc.createElement("div");
    el.className = "ds-update-toast";
    el.setAttribute("role", "status");
    el.setAttribute("aria-live", "polite");
    const span = doc.createElement("span");
    const close = doc.createElement("button");
    close.type = "button";
    close.className = "ds-toast-close";
    close.setAttribute("aria-label", "Dismiss notification");
    close.textContent = "×";
    el.append(span, close);
    placeIn(el, doc);
    requestAnimationFrame(() => {
      span.textContent = options.text ?? `App updated to v${version}`;
      el.classList.add("is-shown");
    });
    let stop = () => {};
    let gone = false;
    const dismiss = () => {
      if (gone)
        return;
      gone = true;
      stop();
      el.classList.remove("is-shown");
      const ms = parseFloat(getComputedStyle(el).transitionDuration) * 1000 || 0;
      setTimeout(() => {
        el.remove();
        onDismiss?.();
      }, ms);
    };
    close.addEventListener("click", dismiss);
    stop = pausableTimer(el, duration, dismiss);
    return dismiss;
  }
  // src/js/dialog.ts
  function bindSettingsDialog(dialog, options = {}) {
    const tablist = dialog.querySelector('.ds-tabs, [role="tablist"]');
    const tabs = tablist ? bindTabs(tablist) : null;
    const onClick = (e) => {
      const target = e.target;
      if (target === dialog || target.closest("[data-ds-close]"))
        dialog.close();
    };
    const onClose = () => options.onClose?.();
    dialog.addEventListener("click", onClick);
    dialog.addEventListener("close", onClose);
    return {
      open: () => {
        if (!dialog.open)
          dialog.showModal();
      },
      close: () => dialog.close(),
      tabs,
      destroy: () => {
        tabs?.destroy();
        dialog.removeEventListener("click", onClick);
        dialog.removeEventListener("close", onClose);
      }
    };
  }
  // src/js/theme.ts
  function applyTheme(theme, el = document.documentElement) {
    el.classList.toggle("dark", theme === "dark");
    el.classList.toggle("light", theme === "light");
  }
  // src/js/message.ts
  function toggle(button) {
    const target = document.getElementById(button.getAttribute("aria-controls") ?? "");
    if (!target)
      return;
    const open = target.hidden;
    button.setAttribute("aria-expanded", String(open));
    target.hidden = !open;
  }
  function bindMessages(chat) {
    chat.querySelectorAll("[data-ds-toggle]").forEach((b) => {
      const target = document.getElementById(b.getAttribute("aria-controls") ?? "");
      if (!b.hasAttribute("aria-expanded"))
        b.setAttribute("aria-expanded", String(!target?.hidden));
    });
    const onClick = (e) => {
      const button = e.target.closest("[data-ds-toggle]");
      if (button && chat.contains(button))
        toggle(button);
    };
    chat.addEventListener("click", onClick);
    return { destroy: () => chat.removeEventListener("click", onClick) };
  }
  // src/js/task-preview.ts
  var cardCount = 0;
  function bindTaskPreviews(container, options) {
    const card = document.createElement("div");
    card.className = "ds-task-preview";
    card.id = `ds-task-preview-${++cardCount}`;
    card.setAttribute("role", "tooltip");
    card.hidden = true;
    document.body.append(card);
    let current = null;
    let dismissed = null;
    let onCard = false;
    let timer = 0;
    const linkOf = (e) => e.target instanceof Element ? e.target.closest("a.ds-task-link[data-task]") : null;
    function place(link) {
      const r = link.getBoundingClientRect();
      const maxLeft = window.innerWidth - card.offsetWidth - 8;
      const left = Math.max(8, Math.min(r.left, maxLeft));
      const below = r.bottom + 6 + card.offsetHeight <= window.innerHeight;
      const top = below ? r.bottom + 6 : r.top - 6 - card.offsetHeight;
      card.style.setProperty("--ds-preview-top", `${top + window.scrollY}px`);
      card.style.setProperty("--ds-preview-left", `${left + window.scrollX}px`);
    }
    function show(link) {
      window.clearTimeout(timer);
      if (current && current !== link)
        current.removeAttribute("aria-describedby");
      current = link;
      card.replaceChildren();
      if (options.render(link.dataset.task ?? "", card) === false)
        return hide();
      link.setAttribute("aria-describedby", card.id);
      card.hidden = false;
      place(link);
    }
    function hide() {
      window.clearTimeout(timer);
      card.hidden = true;
      current?.removeAttribute("aria-describedby");
      current = null;
    }
    const later = (fn, ms) => {
      window.clearTimeout(timer);
      timer = window.setTimeout(fn, ms);
    };
    const onOver = (e) => {
      const link = linkOf(e);
      if (!link || link === dismissed)
        return;
      if (link === current && !card.hidden)
        return window.clearTimeout(timer);
      later(() => show(link), options.delay ?? 300);
    };
    const onOut = (e) => {
      const link = linkOf(e);
      if (!link)
        return;
      const to = e.relatedTarget instanceof Node ? e.relatedTarget : null;
      if (to && link.contains(to))
        return;
      dismissed = null;
      if (to && card.contains(to))
        return;
      later(hide, 150);
    };
    const onFocus = (e) => {
      const link = linkOf(e);
      if (link)
        show(link);
    };
    const onBlur = (e) => {
      if (linkOf(e) && !onCard)
        hide();
    };
    const onKey = (e) => {
      if (e.key === "Escape" && !card.hidden) {
        dismissed = current;
        hide();
      }
    };
    const onCardEnter = () => {
      onCard = true;
      window.clearTimeout(timer);
    };
    const onCardLeave = () => {
      onCard = false;
      later(hide, 150);
    };
    const onMove = (e) => {
      if (!card.hidden && !(e.target instanceof Node && card.contains(e.target)))
        hide();
    };
    container.addEventListener("mouseover", onOver);
    container.addEventListener("mouseout", onOut);
    container.addEventListener("focusin", onFocus);
    container.addEventListener("focusout", onBlur);
    document.addEventListener("keydown", onKey);
    card.addEventListener("mouseenter", onCardEnter);
    card.addEventListener("mouseleave", onCardLeave);
    document.addEventListener("scroll", onMove, true);
    window.addEventListener("resize", onMove);
    return {
      hide,
      destroy: () => {
        hide();
        container.removeEventListener("mouseover", onOver);
        container.removeEventListener("mouseout", onOut);
        container.removeEventListener("focusin", onFocus);
        container.removeEventListener("focusout", onBlur);
        document.removeEventListener("keydown", onKey);
        document.removeEventListener("scroll", onMove, true);
        window.removeEventListener("resize", onMove);
        card.remove();
      }
    };
  }
  // src/js/slider.ts
  function fraction(input, value) {
    const min = Number(input.min || 0);
    const max = Number(input.max || 100);
    return max === min ? 0 : Math.min(1, Math.max(0, (value - min) / (max - min)));
  }
  function snap(input, value) {
    const probe = input.cloneNode();
    probe.value = String(value);
    return Number(probe.value);
  }
  function bindSlider(root, options = {}) {
    const input = root.querySelector('input[type="range"]');
    if (!input)
      throw new Error('bindSlider: no <input type="range"> inside');
    const output = root.querySelector(".ds-slider-value");
    const reset = root.querySelector(".ds-slider-reset");
    const format = options.format ?? ((v) => String(v));
    const valueText = options.valueText ?? format;
    const dataDefault = root.dataset.default;
    const wanted = options.defaultValue ?? (dataDefault !== undefined ? Number(dataDefault) : undefined);
    const def = wanted === undefined ? undefined : snap(input, wanted);
    output?.setAttribute("aria-live", "off");
    if (def !== undefined)
      root.style.setProperty("--ds-slider-default", String(fraction(input, def)));
    else
      root.classList.add("ds-slider--no-default");
    const render = () => {
      const v = Number(input.value);
      root.style.setProperty("--ds-slider-pos", String(fraction(input, v)));
      if (output)
        output.textContent = format(v);
      input.setAttribute("aria-valuetext", valueText(v) + (v === def ? ", default" : ""));
      const changed = def !== undefined && v !== def;
      root.toggleAttribute("data-changed", changed);
      if (reset)
        reset.hidden = !changed || input.disabled;
    };
    const onInput = () => {
      render();
      options.onInput?.(Number(input.value));
    };
    const onChange = () => {
      render();
      options.onChange?.(Number(input.value));
    };
    const onReset = () => {
      if (def === undefined)
        return;
      input.value = String(def);
      render();
      input.focus();
      options.onInput?.(Number(input.value));
      options.onChange?.(Number(input.value));
    };
    input.addEventListener("input", onInput);
    input.addEventListener("change", onChange);
    reset?.addEventListener("click", onReset);
    render();
    return {
      value: () => Number(input.value),
      set: (value) => {
        input.value = String(value);
        render();
      },
      destroy: () => {
        input.removeEventListener("input", onInput);
        input.removeEventListener("change", onChange);
        reset?.removeEventListener("click", onReset);
      }
    };
  }
  // demo/demo.ts
  var names = Array.from(new Set(Array.from(tokens_default.matchAll(/(--ds-[\w-]+)\s*:/g), (m) => m[1])));
  function group(name) {
    if (name.startsWith("--ds-color-"))
      return "color";
    if (name.startsWith("--ds-space-"))
      return "space";
    if (/^--ds-(font|text|weight|leading|tracking)-/.test(name))
      return "type";
    if (/^--ds-(radius|shadow)-/.test(name))
      return "shape";
    return "other";
  }
  function tokenEl(name) {
    const row = document.createElement("div");
    row.className = "demo-token";
    const code = document.createElement("code");
    code.textContent = name;
    const kind = group(name);
    let sample = document.createElement("span");
    const v = `var(${name})`;
    if (kind === "color") {
      sample.className = "demo-swatch";
      sample.style.background = v;
    } else if (kind === "space") {
      sample.className = "demo-bar";
      sample.style.width = v;
    } else if (kind === "shape") {
      sample.className = "demo-shape";
      if (name.includes("radius"))
        sample.style.borderRadius = v;
      else
        sample.style.boxShadow = v;
    } else if (kind === "type") {
      sample.textContent = "Aa";
      if (name.includes("font-"))
        sample.style.fontFamily = v;
      else if (name.includes("text-"))
        sample.style.fontSize = v;
      else if (name.includes("weight-"))
        sample.style.fontWeight = v;
      else if (name.includes("leading-"))
        sample.style.lineHeight = v;
      else
        sample.style.letterSpacing = v;
    } else {
      sample = null;
    }
    if (sample)
      row.append(sample);
    row.append(code);
    return row;
  }
  function fillPanel(panel, template) {
    const prefix = `${panel.dataset.panel}-`;
    const frag = template.content.cloneNode(true);
    frag.querySelectorAll("*").forEach((el) => {
      for (const attr of ["id", "aria-controls", "aria-labelledby", "aria-describedby"]) {
        const val = el.getAttribute(attr);
        if (val)
          el.setAttribute(attr, val.replace(/X-/g, prefix));
      }
    });
    frag.querySelectorAll("[data-tokens]").forEach((box) => {
      names.filter((n) => group(n) === box.dataset.tokens).forEach((n) => box.append(tokenEl(n)));
    });
    panel.append(frag);
    panel.querySelectorAll(".ds-switch").forEach((s) => bindSwitch(s));
    panel.querySelectorAll(".ds-tabs").forEach((t) => bindTabs(t));
    panel.querySelectorAll("[data-menu-trigger]").forEach((trigger) => {
      const menu = panel.querySelector(`#${trigger.getAttribute("aria-controls")}`);
      if (menu)
        bindMenu(trigger, menu, {
          onSelect: (item) => showToast(`Chose ${item.textContent?.trim()}`)
        });
    });
    panel.querySelectorAll("[data-toast]").forEach((b) => b.addEventListener("click", () => showToast(`This is a ${b.dataset.toast} toast`, { type: b.dataset.toast })));
    panel.querySelectorAll("[data-demo-chat]").forEach((chat) => bindMessages(chat));
    const demoTasks = {
      "12": ["Put the guide online", "in progress · docs"],
      "13": ["Check the links on the first page", "soon · docs"],
      "14": ["Switch for push to talk", "in progress · still being added"]
    };
    panel.querySelectorAll("[data-demo-tasks]").forEach((box) => bindTaskPreviews(box, {
      render: (id, card) => {
        const t = demoTasks[id];
        if (!t)
          return false;
        const title = document.createElement("p");
        title.className = "ds-task-preview-title";
        title.textContent = `#${id} ${t[0]}`;
        const meta = document.createElement("p");
        meta.className = "ds-task-preview-meta";
        meta.textContent = t[1];
        card.append(title, meta);
      }
    }));
    const sliderFormats = {
      speed: { format: (v) => `${v.toFixed(1)} ×`, valueText: (v) => `${v.toFixed(1)} times` },
      steps: { format: (v) => `${v} of 5` },
      seconds: { format: (v) => `${v.toFixed(1)} s`, valueText: (v) => `${v} seconds` }
    };
    panel.querySelectorAll("[data-demo-slider]").forEach((s) => bindSlider(s, {
      ...sliderFormats[s.dataset.demoSlider ?? ""],
      onChange: (v) => showToast(`Set to ${v}`, { type: "success" })
    }));
    panel.querySelectorAll("[data-update-toast]").forEach((b) => b.addEventListener("click", () => showUpdateToast("1.2.3")));
  }
  function main() {
    initToasts();
    const template = document.getElementById("parts");
    document.querySelectorAll("[data-panel]").forEach((p) => fillPanel(p, template));
    document.querySelectorAll("[data-theme-set]").forEach((b) => b.addEventListener("click", () => applyTheme(b.dataset.themeSet)));
    const dialog = document.getElementById("settings");
    const settings = bindSettingsDialog(dialog);
    dialog.querySelectorAll(".ds-switch").forEach((s) => bindSwitch(s));
    document.getElementById("open-settings")?.addEventListener("click", settings.open);
  }
  main();
})();
