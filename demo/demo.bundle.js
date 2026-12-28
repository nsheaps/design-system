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

  /* ---------- Motion ----------
   * Every time is multiplied by --ds-motion-scale: one setting for all animation speed.
   * Steps, on <html> (or any container): data-ds-motion="slowest|slower|normal|faster|fastest".
   * The device's "reduce motion" wins: the scale is then 0 whatever the step.
   * JS animations read it with motionScale() from js/motion.ts (0 stays 0).
   * Indicators that carry a meaning (a spinner, a joining/reconnecting ring) don't scale to 0:
   * they keep their own period and must stay recognisable standing still (shape + words). */
  --ds-motion-scale: 1;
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
  /* Choice list: rows scroll inside this height */
  --ds-choice-max-height: 22rem;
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
  --ds-pill-height: 92px; /* at least; grows with large text */
  --ds-pill-lines: 2.25rem; /* name + state word under a circle, 36px at 16px text */
  --ds-pill-min-width: 224px; /* room for three circles; none on a phone */
  --ds-pill-rise: 0px; /* worked out in .ds-callbar-stand from --ds-pill-lines */
  --ds-pill-pad: 16px;
  --ds-pill-gap: 12px;
  --ds-presence-size: 56px; /* circle of one person */
  --ds-ring-width: 2px; /* turning arc; 4px on a person's circle */
  --ds-voice-level: 0; /* 0…1, set by setVoiceLevel(): the dot grows with the voice */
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
[data-ds-look],
[data-ds-motion] {
  --ds-duration-fast: calc(0.12s * var(--ds-motion-scale)); /* tab hover */
  --ds-duration-base: calc(0.15s * var(--ds-motion-scale)); /* button hover */
  --ds-duration-slow: calc(0.2s * var(--ds-motion-scale)); /* switch, toast in */
  --ds-duration-slower: calc(0.3s * var(--ds-motion-scale)); /* update toast in/out */
  --ds-duration-scroll: calc(1s * var(--ds-motion-scale)); /* scroll to the end after sending */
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
  /* Text field and native select: as high as a control; the border keeps 4.5:1 */
  --ds-field-height: var(--ds-control-height);
  --ds-field-radius: var(--ds-radius-md);
  --ds-color-field-border: var(--ds-color-text-muted);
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
  --ds-color-pill-border: var(--ds-color-border-strong);
}

[data-ds-motion='slowest'] {
  --ds-motion-scale: 2;
}
[data-ds-motion='slower'] {
  --ds-motion-scale: 1.5;
}
[data-ds-motion='normal'] {
  --ds-motion-scale: 1;
}
[data-ds-motion='faster'] {
  --ds-motion-scale: 0.67;
}
[data-ds-motion='fastest'] {
  --ds-motion-scale: 0.4;
}
@media (prefers-reduced-motion: reduce) {
  :root,
  [data-ds-motion] {
    --ds-motion-scale: 0;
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
  // src/js/choice-list.ts
  var defaultTexts = {
    hear: (n) => `Hear ${n}`,
    stopInstalling: (n) => `Stop installing ${n}`,
    installed: (n) => `${n} is ready`,
    noSample: "No example to hear",
    notInstalled: (size) => size ? `Not installed · ${size}` : "Not installed",
    installing: (p) => `Installing… ${p}%`,
    failed: (e) => e ? `Couldn't install: ${e}` : "Couldn't install",
    question: (i) => [
      `Install ${i.name}?`,
      i.size,
      i.source && `from ${i.source}`,
      i.licence && `licence ${i.licence}`
    ].filter(Boolean).join(" · "),
    install: "Install",
    notNow: "Not now",
    stop: "Stop",
    tryAgain: "Try again",
    isDefault: "default",
    filter: "Find",
    shown: (s, a) => `${s} of ${a} shown`
  };
  var counter = 0;
  function el(tag, className, text) {
    const node = document.createElement(tag);
    if (className)
      node.className = className;
    if (text !== undefined)
      node.textContent = text;
    return node;
  }
  function button(className, text) {
    const b = el("button", `ds-btn ${className}`, text);
    b.type = "button";
    return b;
  }
  function statusText(item, t) {
    switch (item.state) {
      case "missing":
        return t.notInstalled(item.size);
      case "installing":
        return t.installing(Math.round((item.progress ?? 0) * 100));
      case "failed":
        return t.failed(item.error);
      case "unavailable":
        return item.reason ?? "";
      default:
        return item.hasSample === false ? t.noSample : "";
    }
  }
  function createChoiceList(options) {
    const t = { ...defaultTexts, ...options.texts };
    const id = `ds-choice-${++counter}`;
    const items = new Map(options.items.map((i) => [i.value, { ...i }]));
    let current = options.value;
    let playing = null;
    let asking = null;
    let focused = current;
    const root = el("div", "ds-choice");
    const fieldset = el("fieldset", "ds-choice-list");
    fieldset.append(el("legend", "ds-choice-legend", options.label));
    const live = el("p", "ds-visually-hidden");
    live.setAttribute("role", "status");
    let filter = null;
    let count = null;
    if (items.size >= (options.filterFrom ?? 8)) {
      const label = el("label", "ds-choice-filter");
      label.append(el("span", "ds-choice-filter-label", t.filter));
      filter = el("input", "ds-input");
      filter.type = "search";
      filter.setAttribute("aria-controls", `${id}-rows`);
      label.append(filter);
      count = el("span", "ds-choice-count");
      count.setAttribute("aria-live", "polite");
      root.append(label, count);
    }
    const rows = el("div", "ds-choice-rows");
    rows.id = `${id}-rows`;
    fieldset.append(rows);
    root.append(fieldset, live);
    const rowEls = new Map;
    function draw(value) {
      const item = items.get(value);
      if (!item)
        return;
      const row = renderRow(item);
      const old = rowEls.get(value);
      const hadFocus = old?.contains(document.activeElement) ? document.activeElement : null;
      if (old)
        old.replaceWith(row);
      else
        rows.append(row);
      rowEls.set(value, row);
      if (filter?.value)
        onFilter();
      if (hadFocus instanceof HTMLElement) {
        const same = hadFocus.dataset.part ? row.querySelector(`[data-part="${hadFocus.dataset.part}"]`) : null;
        (same ?? row.querySelector("input"))?.focus();
      }
    }
    function renderRow(item) {
      const state = item.state ?? "ready";
      const row = el("div", "ds-choice-row");
      row.dataset.value = item.value;
      row.dataset.state = state;
      if (item.value === current)
        row.dataset.chosen = "";
      const main = el("label", "ds-choice-main");
      const radio = el("input", "ds-choice-radio");
      radio.type = "radio";
      radio.name = id;
      radio.value = item.value;
      radio.checked = item.value === current;
      radio.disabled = state === "unavailable" || state === "installing";
      radio.dataset.part = "radio";
      const text = el("span", "ds-choice-text");
      const name = el("span", "ds-choice-name", item.name);
      text.append(name);
      if (item.isDefault)
        text.append(el("span", "ds-choice-tag", t.isDefault));
      if (item.detail)
        text.append(el("span", "ds-choice-detail", item.detail));
      main.append(radio, text);
      row.append(main);
      if (item.hasSample !== false)
        row.append(renderHear(item, radio.disabled));
      const status = statusText(item, t);
      if (status) {
        const s = el("span", "ds-choice-status", status);
        s.id = `${id}-${cssId(item.value)}-status`;
        radio.setAttribute("aria-describedby", s.id);
        row.append(s);
      }
      const extra = renderExtra(item, state);
      if (extra)
        row.append(extra);
      return row;
    }
    function renderHear(item, radioDisabled) {
      const on = playing === item.value;
      const b = button("ds-btn--ghost ds-choice-hear", "");
      b.append(icon(on ? "M4 4h8v8H4z" : "M5 3l8 5-8 5z"));
      b.setAttribute("aria-label", t.hear(item.name));
      b.setAttribute("aria-pressed", String(on));
      b.dataset.part = "hear";
      b.dataset.always = String(radioDisabled);
      b.tabIndex = radioDisabled || item.value === (focused ?? current) ? 0 : -1;
      b.addEventListener("click", () => on ? options.onStopHearing?.(item.value) : options.onHear?.(item.value));
      return b;
    }
    function renderExtra(item, state) {
      if (state === "installing") {
        const box = el("div", "ds-choice-extra");
        const bar = el("progress", "ds-choice-progress");
        bar.max = 1;
        bar.value = item.progress ?? 0;
        bar.setAttribute("aria-label", t.installing(Math.round((item.progress ?? 0) * 100)));
        const stop = button("ds-choice-stop", t.stop);
        stop.setAttribute("aria-label", t.stopInstalling(item.name));
        stop.dataset.part = "stop";
        stop.addEventListener("click", () => options.onStop?.(item.value));
        box.append(bar, stop);
        return box;
      }
      if (state === "failed" && asking !== item.value) {
        const box = el("div", "ds-choice-extra");
        const retry = button("ds-choice-retry", t.tryAgain);
        retry.setAttribute("aria-label", `${t.tryAgain}: ${item.name}`);
        retry.dataset.part = "retry";
        retry.addEventListener("click", () => startInstall(item.value));
        box.append(retry);
        return box;
      }
      if (asking !== item.value || state !== "missing" && state !== "failed")
        return null;
      const box = el("div", "ds-choice-extra ds-choice-question");
      box.setAttribute("role", "group");
      const q = el("p", "ds-choice-question-text", t.question(item));
      q.id = `${id}-${cssId(item.value)}-q`;
      box.setAttribute("aria-labelledby", q.id);
      const install = button("ds-btn--primary", state === "failed" ? t.tryAgain : t.install);
      install.dataset.part = "install";
      install.addEventListener("click", () => startInstall(item.value));
      const later = button("", t.notNow);
      later.dataset.part = "later";
      later.addEventListener("click", () => {
        asking = null;
        draw(item.value);
        rowEls.get(item.value)?.querySelector("input")?.focus();
      });
      box.append(q, install, later);
      return box;
    }
    function startInstall(value) {
      asking = null;
      options.onInstall?.(value);
      draw(value);
      focusIn(value, ["stop", "retry", "radio"]);
    }
    function focusIn(value, parts) {
      const row = rowEls.get(value);
      for (const part of parts) {
        const target = row?.querySelector(`[data-part="${part}"]`);
        if (target && !target.disabled)
          return target.focus();
      }
    }
    function announce(text) {
      live.textContent = "";
      live.textContent = text;
    }
    function setFocused(value) {
      if (focused === value)
        return;
      focused = value;
      rowEls.forEach((row, v) => {
        const hear = row.querySelector(".ds-choice-hear");
        if (hear)
          hear.tabIndex = v === value || hear.dataset.always === "true" ? 0 : -1;
      });
    }
    const onChange = (e) => {
      const radio = e.target;
      if (radio.type !== "radio")
        return;
      const item = items.get(radio.value);
      if (!item)
        return;
      const state = item.state ?? "ready";
      if (state === "missing" || state === "failed") {
        radio.checked = false;
        const was = current ? rowEls.get(current)?.querySelector("input") : null;
        if (was)
          was.checked = true;
        const before = asking;
        asking = item.value;
        if (before && before !== item.value)
          draw(before);
        draw(item.value);
        announce(t.question(item));
        return;
      }
      const before = current;
      current = item.value;
      if (asking) {
        const a = asking;
        asking = null;
        draw(a);
      }
      if (before)
        draw(before);
      draw(item.value);
      options.onChoose?.(item.value);
    };
    const onFocusIn = (e) => {
      const row = e.target.closest(".ds-choice-row");
      if (row?.dataset.value)
        setFocused(row.dataset.value);
    };
    const onFilter = () => {
      if (!filter || !count)
        return;
      const q = filter.value.trim().toLowerCase();
      let shown = 0;
      rowEls.forEach((row, v) => {
        const item = items.get(v);
        const hay = `${item?.name} ${item?.detail ?? ""}`.toLowerCase();
        const show = !q || hay.includes(q) || v === current || v === asking;
        row.hidden = !show;
        if (show)
          shown++;
      });
      count.textContent = q ? t.shown(shown, items.size) : "";
    };
    items.forEach((_, v) => draw(v));
    fieldset.addEventListener("change", onChange);
    fieldset.addEventListener("focusin", onFocusIn);
    filter?.addEventListener("input", onFilter);
    return {
      el: root,
      value: () => current,
      setValue: (value) => {
        if (!items.has(value))
          return;
        const before = current;
        current = value;
        if (before)
          draw(before);
        draw(value);
      },
      update: (value, patch) => {
        const item = items.get(value);
        if (!item)
          return;
        const was = item.state ?? "ready";
        Object.assign(item, patch);
        const now = item.state ?? "ready";
        const row = rowEls.get(value);
        if (was === "installing" && now === "installing" && row) {
          const p = Math.round((item.progress ?? 0) * 100);
          const bar = row.querySelector("progress");
          if (bar) {
            bar.value = item.progress ?? 0;
            bar.setAttribute("aria-label", t.installing(p));
          }
          const status = row.querySelector(".ds-choice-status");
          if (status)
            status.textContent = t.installing(p);
          return;
        }
        draw(value);
        if (was !== now)
          announce(now === "ready" ? t.installed(item.name) : `${item.name}: ${statusText(item, t)}`);
      },
      setPlaying: (value) => {
        const before = playing;
        playing = value;
        if (before)
          draw(before);
        if (value)
          draw(value);
      },
      destroy: () => {
        fieldset.removeEventListener("change", onChange);
        fieldset.removeEventListener("focusin", onFocusIn);
        filter?.removeEventListener("input", onFilter);
        root.remove();
      }
    };
  }
  function icon(path) {
    const ns = "http://www.w3.org/2000/svg";
    const svg = document.createElementNS(ns, "svg");
    svg.setAttribute("viewBox", "0 0 16 16");
    svg.setAttribute("width", "16");
    svg.setAttribute("height", "16");
    svg.setAttribute("fill", "currentColor");
    svg.setAttribute("aria-hidden", "true");
    const p = document.createElementNS(ns, "path");
    p.setAttribute("d", path);
    svg.append(p);
    return svg;
  }
  function cssId(value) {
    return value.replace(/[^\w-]/g, "_");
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
    panel.querySelectorAll("[data-demo-choice]").forEach((box) => {
      const list = createChoiceList({
        label: "Voice of docs",
        value: "imogen",
        items: demoVoices(),
        onChoose: (v) => showToast(`Chose ${v}`, { type: "success" }),
        onHear: (v) => {
          list.setPlaying(v);
          window.setTimeout(() => list.setPlaying(null), 2000);
        },
        onStopHearing: () => list.setPlaying(null),
        onInstall: (v) => fakeInstall(list, v),
        onStop: (v) => list.update(v, { state: "missing", progress: 0 })
      });
      box.append(list.el);
    });
    panel.querySelectorAll("[data-update-toast]").forEach((b) => b.addEventListener("click", () => showUpdateToast("1.2.3")));
  }
  function demoVoices() {
    const phonon = ["Zoey", "Arthur", "Beatrice", "Cyrus", "Delphine", "Edmund", "Florence"];
    return [
      { value: "imogen", name: "Imogen", detail: "English (UK) · Phonon", isDefault: true },
      {
        value: "daniel",
        name: "Daniel",
        detail: "English (UK) · voice of the Mac",
        hasSample: false
      },
      {
        value: "karen",
        name: "Karen",
        detail: "English (Australia) · voice of the Mac",
        state: "unavailable",
        reason: "Not on this Mac",
        hasSample: false
      },
      {
        value: "long",
        name: "Bartholomew-Maximilian, the voice with a rather long name",
        detail: "English (US) · Phonon",
        state: "failed",
        error: "the line broke off",
        size: "312 MB",
        source: "ollama.com",
        licence: "Apache 2.0"
      },
      ...phonon.map((n) => ({
        value: n.toLowerCase(),
        name: n,
        detail: "English (US) · Phonon",
        state: "missing",
        size: "312 MB",
        source: "ollama.com, github.com",
        licence: "Apache 2.0, MIT"
      }))
    ];
  }
  function fakeInstall(list, value) {
    let p = 0;
    list.update(value, { state: "installing", progress: 0 });
    const timer = window.setInterval(() => {
      p += 0.2;
      if (list.el.querySelector(`[data-value="${value}"]`)?.getAttribute("data-state") !== "installing") {
        window.clearInterval(timer);
      } else if (p >= 1) {
        window.clearInterval(timer);
        list.update(value, { state: "ready" });
        list.setValue(value);
      } else
        list.update(value, { progress: p });
    }, 1000);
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
