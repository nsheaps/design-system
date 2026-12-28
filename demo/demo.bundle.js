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
  --ds-icon-size: 24px; /* .ds-icon, the call page's icons */
  --ds-icon-btn-size: 28px; /* close, menu trigger */
  /* Call bar (components.css "Call bar"); phone sizes are set there, up to 40rem */
  --ds-callbar-height: 56px;
  --ds-callbar-pad: 8px; /* at the ends */
  --ds-callbar-gap: 12px;
  --ds-pill-height: 74px; /* at least; more rows make it higher */
  --ds-pill-rise: 0px; /* what several rows stand out above and below, set by sizePill() */
  --ds-pill-pad: 14px;
  --ds-pill-gap: 18px;
  --ds-presence-size: 56px; /* circle of one person; sizePill() makes it smaller */
  --ds-turning-since: 0s; /* negative: the ring of somebody at work goes on where it was */
  --ds-ring-width: 2px; /* turning arc; 4px on a person's circle */
  --ds-voice-level: 0; /* 0…1, set by setVoiceLevel(): the dot grows with the voice */
  --ds-ball-least: 0.24; /* the silent ball, as a part of its circle; small circles: 0.44 */
  --ds-ball-grows: 3.1; /* how much a loud voice adds: up to the ring; small circles: 1.25 */
  --ds-round-size: 44px;
  --ds-round-big-size: 92px; /* Call */
  --ds-round-hold-size: 76px; /* Hold to talk */
  --ds-shadow-pill: 0 1px 5px rgb(0 0 0 / 0.16);
  --ds-color-round-hover: light-dark(#e5e7eb, #404040); /* grey circle */
  /* Big Call button: line, icon and its touch label (13.6px text: 5.0 / 9.2 on white / box) */
  --ds-color-round-call: light-dark(#15803d, #4ade80);
  --ds-color-round-call-hover-bg: light-dark(#dcfce7, #14532d);
  --ds-color-round-call-hover-icon: light-dark(#111827, #ffffff);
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
  --ds-tab-radius: var(--ds-radius-sm);
  --ds-tab-weight: var(--ds-weight-normal);
  --ds-tab-selected-weight: var(--ds-weight-medium);
  --ds-color-tab-hover-text: var(--ds-color-text-secondary);
  --ds-color-tab-hover-bg: var(--ds-color-bg-hover);
  --ds-color-tab-selected-bg: var(--ds-color-bg-active);
  --ds-color-pill-border: var(--ds-color-border-strong);
  /* People in the call: each keeps their colour, in the circle and in the chat (data-person="1" to "6") */
  --ds-person-color: currentColor;
  --ds-color-person-1: light-dark(#858ae9, #777bc4);
  --ds-color-person-2: light-dark(#6d177e, #e1aaed);
  --ds-color-person-3: light-dark(#c96598, #af4d80);
  --ds-color-person-4: light-dark(#383838, #a1a1a1);
  --ds-color-person-5: light-dark(#8133d6, #9032f2);
  --ds-color-person-6: light-dark(#0c665a, #87fae4);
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
      if (e.altKey || e.ctrlKey || e.metaKey)
        return;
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
      if (e.altKey || e.ctrlKey || e.metaKey)
        return;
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
      if (e.altKey || e.ctrlKey || e.metaKey)
        return;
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
  // src/js/icons.ts
  var MATERIAL = "0 -960 960 960";
  var icons = {
    call: {
      viewBox: MATERIAL,
      d: "M798-120q-125 0-247-54.5T329-329Q229-429 174.5-551T120-798q0-18 12-30t30-12h162q14 0 25 9.5t13 22.5l26 140q2 16-1 27t-11 19l-97 98q20 37 47.5 71.5T387-386q31 31 65 57.5t72 48.5l94-94q9-9 23.5-13.5T670-390l138 28q14 4 23 14.5t9 23.5v162q0 18-12 30t-30 12Z"
    },
    callEnd: {
      viewBox: MATERIAL,
      d: "M480-640q118 0 232.5 47.5T916-450q12 12 12 28t-12 28l-92 90q-11 11-25.5 12t-26.5-8l-116-88q-8-6-12-14t-4-18v-114q-38-12-78-19t-82-7q-42 0-82 7t-78 19v114q0 10-4 18t-12 14l-116 88q-12 9-26.5 8T136-304l-92-90q-12-12-12-28t12-28q88-95 203-142.5T480-640Z"
    },
    logout: {
      viewBox: MATERIAL,
      d: "M200-120q-33 0-56.5-23.5T120-200v-560q0-33 23.5-56.5T200-840h280v80H200v560h280v80H200Zm440-160-55-58 102-102H360v-80h327L585-622l55-58 200 200-200 200Z"
    },
    doorOpen: {
      viewBox: MATERIAL,
      d: "M120-120v-80h80v-560q0-33 23.5-56.5T280-840h400q33 0 56.5 23.5T760-760v560h80v80H120Zm480-80h80v-560H500v-44q44 8 72 41t28 77v486ZM440-440q17 0 28.5-11.5T480-480q0-17-11.5-28.5T440-520q-17 0-28.5 11.5T400-480q0 17 11.5 28.5T440-440Z"
    },
    moreVert: {
      viewBox: MATERIAL,
      d: "M480-160q-33 0-56.5-23.5T400-240q0-33 23.5-56.5T480-320q33 0 56.5 23.5T560-240q0 33-23.5 56.5T480-160Zm0-240q-33 0-56.5-23.5T400-480q0-33 23.5-56.5T480-560q33 0 56.5 23.5T560-480q0 33-23.5 56.5T480-400Zm0-240q-33 0-56.5-23.5T400-720q0-33 23.5-56.5T480-800q33 0 56.5 23.5T560-720q0 33-23.5 56.5T480-640Z"
    },
    mic: {
      viewBox: MATERIAL,
      d: "M480-400q-50 0-85-35t-35-85v-240q0-50 35-85t85-35q50 0 85 35t35 85v240q0 50-35 85t-85 35Zm-40 280v-123q-104-14-172-93t-68-184h80q0 83 58.5 141.5T480-320q83 0 141.5-58.5T680-520h80q0 105-68 184t-172 93v123h-80Z"
    },
    micOff: {
      viewBox: MATERIAL,
      d: "m710-362-58-58q14-23 21-48t7-52h80q0 44-13 83.5T710-362ZM592-482 360-714v-46q0-50 35-85t85-35q50 0 85 35t35 85v240q0 11-2.5 20t-5.5 18ZM440-120v-124q-104-14-172-92.5T200-520h80q0 83 58.5 141.5T480-320q34 0 64.5-10.5T600-360l57 57q-29 23-63.5 38.5T520-244v124h-80Zm352 64L56-792l56-56 736 736-56 56Z"
    },
    settingsVoice: {
      viewBox: MATERIAL,
      d: "M320 0q-17 0-28.5-11.5T280-40q0-17 11.5-28.5T320-80q17 0 28.5 11.5T360-40q0 17-11.5 28.5T320 0Zm160 0q-17 0-28.5-11.5T440-40q0-17 11.5-28.5T480-80q17 0 28.5 11.5T520-40q0 17-11.5 28.5T480 0Zm160 0q-17 0-28.5-11.5T600-40q0-17 11.5-28.5T640-80q17 0 28.5 11.5T680-40q0 17-11.5 28.5T640 0ZM480-400q-50 0-85-35t-35-85v-240q0-50 35-85t85-35q50 0 85 35t35 85v240q0 50-35 85t-85 35Zm-40 280v-124q-104-14-172-92.5T200-520h80q0 83 58.5 141.5T480-320q83 0 141.5-58.5T680-520h80q0 105-68 183.5T520-244v124h-80Z"
    },
    interpreterMode: {
      viewBox: MATERIAL,
      d: "M820-300q-25 0-42.5-17.5T760-360v-100q0-25 17.5-42.5T820-520q25 0 42.5 17.5T880-460v100q0 25-17.5 42.5T820-300Zm-20 140v-62q-51-8-85.5-46.5T680-360h40q0 42 29 71t71 29q42 0 71-29t29-71h40q0 53-34.5 91.5T840-222v62h-40ZM360-480q-66 0-113-47t-47-113q0-66 47-113t113-47q14 0 27.5 2t26.5 7q-26 31-40 69.5T360-640q0 43 14 81.5t40 69.5q-13 5-26.5 7t-27.5 2ZM40-160v-111q0-34 17-63t47-44q38-20 82.5-34.5T284-435q-40 28-62 71t-22 93v111H40Zm560-320q-66 0-113-47t-47-113q0-66 47-113t113-47q66 0 113 47t47 113q0 66-47 113t-113 47ZM280-160v-111q0-34 17-63t47-44q51-26 115.5-44T600-440q12 0 23.5.5T646-438q-42 76-16 158t103 120H280Z"
    },
    recordVoiceOver: {
      viewBox: MATERIAL,
      d: "m798-322-62-62q44-41 69-97t25-119q0-63-25-118t-69-96l62-64q56 53 89 125t33 153q0 81-33 153t-89 125ZM670-450l-64-64q18-17 29-38.5t11-47.5q0-26-11-47.5T606-686l64-64q32 29 50 67.5t18 82.5q0 44-18 82.5T670-450Zm-310 10q-66 0-113-47t-47-113q0-66 47-113t113-47q66 0 113 47t47 113q0 66-47 113t-113 47ZM40-120v-112q0-33 17-62t47-44q51-26 115-44t141-18q77 0 141 18t115 44q30 15 47 44t17 62v112H40Z"
    },
    pushToTalk: {
      viewBox: "0 0 24 24",
      d: "M12 11a2.5 2.5 0 0 0 2.5-2.5v-5a2.5 2.5 0 0 0-5 0v5A2.5 2.5 0 0 0 12 11zm4.5-2.5a4.5 4.5 0 0 1-9 0H6a6 6 0 0 0 5.2 5.9V17h1.6v-2.6A6 6 0 0 0 18 8.5zM4 18.5h16a1.5 1.5 0 0 1 0 3H4a1.5 1.5 0 0 1 0-3z"
    }
  };
  var SVG_NS = "http://www.w3.org/2000/svg";
  function createIcon(name) {
    const { viewBox, d } = icons[name];
    const svg = document.createElementNS(SVG_NS, "svg");
    svg.setAttribute("class", "ds-icon");
    svg.setAttribute("viewBox", viewBox);
    svg.setAttribute("aria-hidden", "true");
    svg.setAttribute("focusable", "false");
    const path = document.createElementNS(SVG_NS, "path");
    path.setAttribute("d", d);
    svg.append(path);
    return svg;
  }
  // src/js/call-bar.ts
  var HIDDEN = "hidden";
  function owner(target, root) {
    for (let el = target instanceof Element ? target : null;el && root.contains(el); ) {
      if (el instanceof HTMLElement && el.querySelector(":scope > .ds-bubble"))
        return el;
      el = el.parentElement;
    }
    return null;
  }
  function bindBubbles(root) {
    let hovered = null;
    const reset = (el) => {
      if (el?.dataset.dsBubble === HIDDEN)
        delete el.dataset.dsBubble;
    };
    const onOver = (e) => {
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
    const onFocusOut = (e) => reset(owner(e.target, root));
    const onKey = (e) => {
      if (e.key !== "Escape")
        return;
      for (const el of [hovered, owner(document.activeElement, root)]) {
        if (el && el.dataset.dsBubble !== "shown")
          el.dataset.dsBubble = HIDDEN;
      }
    };
    root.addEventListener("pointerover", onOver);
    root.addEventListener("pointerleave", onLeave);
    root.addEventListener("focusout", onFocusOut);
    document.addEventListener("keydown", onKey);
    return {
      destroy() {
        root.removeEventListener("pointerover", onOver);
        root.removeEventListener("pointerleave", onLeave);
        root.removeEventListener("focusout", onFocusOut);
        document.removeEventListener("keydown", onKey);
      }
    };
  }
  function setVoiceLevel(presence, level) {
    const v = Number.isFinite(level) ? Math.min(1, Math.max(0, level)) : 0;
    presence.style.setProperty("--ds-voice-level", String(v));
  }
  // src/js/call-circles.ts
  var [ROW_SMALLEST, SMALLEST, ROWS] = [32, 24, 4];
  function fitCircles(count, room, isPhone) {
    const [biggest, wide] = isPhone ? [48, 8] : [56, 18];
    const inOneRow = (gap) => Math.min(biggest, Math.floor((room - (count - 1) * gap) / count));
    let gap = wide;
    let size = inOneRow(gap);
    if (size < biggest)
      size = inOneRow(gap = 6);
    if (size >= ROW_SMALLEST)
      return { size, gap, across: count, rows: 1, places: count };
    gap = 5;
    const fit = (one) => Math.max(1, Math.floor((room + gap) / (one + gap)));
    size = SMALLEST;
    for (let rows = 2;rows <= ROWS; rows++) {
      let one = ROW_SMALLEST;
      while (one > SMALLEST && fit(one) * rows < count)
        one--;
      if (fit(one) * rows < count)
        continue;
      size = one;
      break;
    }
    const most = fit(size);
    const places = Math.min(count, most * ROWS);
    const rows = Math.ceil(places / most);
    return { size, gap, across: Math.ceil(places / rows), rows, places };
  }
  function roomForCircles(list) {
    const bar = list.parentElement;
    const stand = bar.parentElement;
    const of = (element, what) => parseFloat(getComputedStyle(element)[what]) || 0;
    const others = [...bar.children].filter((one) => one !== list && one.offsetWidth > 0);
    const taken = others.reduce((sum, one) => sum + one.offsetWidth, 0);
    const gaps = others.length * of(bar, "columnGap");
    const ends = 2 * (of(stand, "paddingLeft") + of(bar, "paddingLeft") + of(list, "paddingLeft"));
    return stand.clientWidth - taken - gaps - ends - 4;
  }
  function sizePill(list, to) {
    const stand = list.closest(".ds-callbar-stand");
    list.classList.toggle("ds-pill--rows", !!to && to.rows > 1);
    list.classList.toggle("ds-pill--tight", !!to && to.size < 40);
    const set = (element, name, value) => value === undefined ? element.style.removeProperty(name) : element.style.setProperty(name, `${value}px`);
    set(list, "--ds-presence-size", to?.size);
    set(list, "--ds-pill-gap", to?.gap);
    if (!to) {
      set(list, "width");
      return void set(stand, "--ds-pill-rise");
    }
    const { size, gap, across, rows } = to;
    const pad = parseFloat(getComputedStyle(list).paddingLeft) || 0;
    set(list, "width", across * size + (across - 1) * gap + 2 * pad + 2);
    const height = rows * size + (rows - 1) * gap + 2 * ROWS_PAD + 2;
    const usual = parseFloat(getComputedStyle(list).minHeight) || 0;
    set(stand, "--ds-pill-rise", rows > 1 ? Math.max(0, (height - usual) / 2) : 0);
  }
  var ROWS_PAD = 9;
  function putInOrder(list, wanted) {
    for (const one of [...list.children])
      if (!wanted.includes(one))
        one.remove();
    for (const [n, one] of wanted.entries())
      if (list.children[n] !== one)
        list.insertBefore(one, list.children[n] ?? null);
  }
  var MOVE = { duration: 320, easing: "cubic-bezier(0.3, 0, 0.2, 1)", id: "seat" };
  var GONE = { opacity: 0, transform: "scale(0.2)" };
  var circleOf = (seat) => seat.firstElementChild;
  function shrinkAway(list, seat, from) {
    const stand = list.closest(".ds-callbar-stand");
    const ghost = document.createElement("div");
    ghost.className = seat.className;
    for (const name of ["data-person", "data-mark"])
      if (seat.hasAttribute(name))
        ghost.setAttribute(name, seat.getAttribute(name));
    ghost.setAttribute("data-going", "");
    ghost.style.cssText = seat.style.cssText;
    ghost.style.setProperty("--ds-presence-size", `${from.width}px`);
    ghost.inert = true;
    ghost.ariaHidden = "true";
    const circle = circleOf(seat).cloneNode(true);
    circle.removeAttribute("id");
    ghost.append(circle);
    stand.append(ghost);
    const at = ghost.getBoundingClientRect();
    ghost.style.translate = `${from.x - at.x}px ${from.y - at.y}px`;
    const remove = () => ghost.remove();
    circle.animate([{ opacity: 1, transform: "none" }, GONE], MOVE).finished.then(remove, remove);
  }
  function arrangeCircles(list, wanted, to) {
    const seats = [...list.children];
    const isSame = seats.length === wanted.length && wanted.every((one) => seats.includes(one));
    const isSeen = !document.hidden && list.checkVisibility();
    const moves = isSeen && !isSame && !matchMedia("(prefers-reduced-motion)").matches;
    if (!moves) {
      putInOrder(list, wanted);
      return sizePill(list, to);
    }
    const before = new Map(seats.map((one) => [one, circleOf(one).getBoundingClientRect()]));
    const [width, hadRows] = [list.offsetWidth, list.classList.contains("ds-pill--rows")];
    for (const one of [list, ...seats.map(circleOf)])
      for (const old of one.getAnimations())
        if (old.id === MOVE.id)
          old.cancel();
    putInOrder(list, wanted);
    sizePill(list, to);
    for (const one of wanted) {
      const [from, at] = [before.get(one), circleOf(one).getBoundingClientRect()];
      if (!from)
        circleOf(one).animate([GONE, { opacity: 1, transform: "none" }], MOVE);
      else if (Math.abs(from.x - at.x) + Math.abs(from.y - at.y) + Math.abs(from.width - at.width) > 1)
        circleOf(one).animate([
          {
            transformOrigin: "0 0",
            transform: `translate(${from.x - at.x}px, ${from.y - at.y}px) scale(${from.width / at.width})`
          },
          { transformOrigin: "0 0", transform: "none" }
        ], MOVE);
    }
    for (const [one, from] of before)
      if (!wanted.includes(one))
        shrinkAway(list, one, from);
    const clipPath = "inset(-20rem 0)";
    const [from, at] = [width, list.offsetWidth].map((one) => ({ clipPath, width: `${one}px` }));
    list.animate(!hadRows && to.rows === 1 ? [from, at] : [{ clipPath }, { clipPath }], MOVE);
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
    panel.querySelectorAll("[data-icon]").forEach((slot) => {
      slot.replaceWith(createIcon(slot.dataset.icon));
    });
    panel.querySelectorAll("[data-demo-level]").forEach((c) => {
      setVoiceLevel(c, Number(c.dataset.demoLevel));
    });
    bindBubbles(panel);
    panel.querySelectorAll("[data-demo-crowd]").forEach((c) => bindCrowd(panel, c));
    panel.querySelectorAll("[data-icons]").forEach((box) => {
      for (const name of Object.keys(icons)) {
        const row = document.createElement("div");
        row.className = "demo-token";
        const code = document.createElement("code");
        code.textContent = name;
        row.append(createIcon(name), code);
        box.append(row);
      }
    });
    panel.querySelectorAll("[data-menu-trigger]").forEach((trigger) => {
      const menu = panel.querySelector(`#${trigger.getAttribute("aria-controls")}`);
      if (menu)
        bindMenu(trigger, menu, {
          onSelect: (item) => showToast(`Chose ${item.textContent?.trim()}`)
        });
    });
    panel.querySelectorAll("[data-toast]").forEach((b) => b.addEventListener("click", () => showToast(`This is a ${b.dataset.toast} toast`, { type: b.dataset.toast })));
    panel.querySelectorAll("[data-update-toast]").forEach((b) => b.addEventListener("click", () => showUpdateToast("1.2.3")));
  }
  function bindCrowd(panel, crowd) {
    const pill = crowd.querySelector(".ds-pill");
    const person = (n) => {
      const seat = document.createElement("div");
      seat.className = n ? "ds-person" : "ds-person ds-person--me";
      seat.dataset.person = String(n % 6 + 1);
      if (n >= 6)
        seat.dataset.mark = n >= 12 ? "half" : "hole";
      const circle = document.createElement("button");
      circle.type = "button";
      circle.className = "ds-presence";
      circle.dataset.state = "in";
      const name = document.createElement("span");
      name.className = "ds-bubble";
      name.ariaHidden = "true";
      name.textContent = circle.ariaLabel = n ? `Person ${n}` : "You";
      const dot = document.createElement("span");
      dot.className = "ds-presence-dot";
      circle.append(dot);
      seat.append(circle, name);
      return seat;
    };
    const [me, ...others] = [person(0), person(1), person(2)];
    const more = document.createElement("button");
    more.type = "button";
    more.className = "ds-pill-more";
    const draw = () => {
      const count = others.length + 1;
      const to = fitCircles(count, roomForCircles(pill), matchMedia("(max-width: 40rem)").matches);
      const left = count - to.places;
      const seen = others.slice(0, left ? to.places - 2 : undefined);
      more.textContent = `+${left + 1}`;
      more.ariaLabel = `${left + 1} more people`;
      arrangeCircles(pill, [...seen, ...left ? [more] : [], me], to);
    };
    panel.querySelector("[data-demo-come]").addEventListener("click", () => {
      others.push(person(others.length + 1));
      draw();
    });
    panel.querySelector("[data-demo-go]").addEventListener("click", () => {
      others.pop();
      draw();
    });
    addEventListener("resize", draw);
    draw();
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
