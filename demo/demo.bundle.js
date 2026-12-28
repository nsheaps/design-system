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
  // demo/stories.ts
  var ID_ATTRS = ["id", "for", "aria-controls", "aria-labelledby", "aria-describedby"];
  function codeOf(section) {
    const html = section.innerHTML.replace(/X-/g, "");
    const lines = html.split(`
`);
    while (lines.length && !lines[0].trim())
      lines.shift();
    while (lines.length && !lines[lines.length - 1].trim())
      lines.pop();
    const indents = lines.filter((l) => l.trim()).map((l) => l.match(/^ */)[0].length);
    const cut = indents.length ? Math.min(...indents) : 0;
    return lines.map((l) => l.slice(cut)).join(`
`);
  }
  function importOf(section) {
    const names = (section.dataset.js ?? "").split(/\s+/).filter(Boolean);
    return names.length ? `import { ${names.join(", ")} } from '@nsheaps/design-system';` : "";
  }
  function el(tag, className, text) {
    const node = document.createElement(tag);
    if (className)
      node.className = className;
    if (text !== undefined)
      node.textContent = text;
    return node;
  }
  function preview(section, theme) {
    const part = section.dataset.part;
    const box = el("div", `demo-preview ds ${theme}`);
    box.setAttribute("role", "group");
    box.setAttribute("aria-label", `${section.dataset.title}, ${theme}`);
    const prefix = `${part}-${theme}-`;
    const copy = section.cloneNode(true);
    copy.querySelectorAll("*").forEach((node) => {
      for (const attr of ID_ATTRS) {
        const val = node.getAttribute(attr);
        if (val)
          node.setAttribute(attr, val.replace(/X-/g, prefix));
      }
    });
    box.append(...Array.from(copy.childNodes));
    return box;
  }
  function codeBlock(label, text, onCopy) {
    const block = el("div", "demo-code");
    const head = el("div", "demo-code-head");
    head.append(el("span", "demo-code-label", label));
    const copy = el("button", "ds-btn demo-copy", "Copy");
    copy.type = "button";
    copy.setAttribute("aria-label", `Copy ${label.toLowerCase()}`);
    copy.addEventListener("click", () => onCopy(text));
    head.append(copy);
    const pre = el("pre", "demo-pre");
    pre.tabIndex = 0;
    pre.setAttribute("aria-label", label);
    pre.append(el("code", "", text));
    block.append(head, pre);
    return block;
  }
  function story(section, opts) {
    const id = section.dataset.part;
    const title = section.dataset.title;
    const article = el("article", "demo-story");
    article.id = id;
    article.setAttribute("aria-labelledby", `${id}-title`);
    const head = el("div", "demo-story-head");
    const h2 = el("h2", "demo-h2");
    h2.id = `${id}-title`;
    const anchor = el("a", "demo-anchor", title);
    anchor.href = `#${id}`;
    h2.append(anchor);
    const share = el("button", "ds-btn demo-share", "Copy link");
    share.type = "button";
    share.setAttribute("aria-label", `Copy link to ${title}`);
    share.addEventListener("click", () => opts.copy(opts.link(id), "Link"));
    head.append(h2, share);
    article.append(head);
    if (section.dataset.note)
      article.append(el("p", "ds-setting-desc demo-note", section.dataset.note));
    const previews = el("div", "demo-previews");
    previews.append(preview(section, "light"), preview(section, "dark"));
    article.append(previews);
    if (section.dataset.code !== "none") {
      article.append(codeBlock("HTML", codeOf(section), (t) => opts.copy(t, "HTML")));
    }
    const js = importOf(section);
    if (js)
      article.append(codeBlock("Script", js, (t) => opts.copy(t, "Script")));
    return article;
  }
  function buildStories(template, nav, main, opts) {
    const sections = Array.from(template.content.querySelectorAll("section[data-part]"));
    const list = el("ul", "demo-nav-list");
    for (const section of sections) {
      const item = el("li", "");
      const a = el("a", "demo-nav-link", section.dataset.title);
      a.href = `#${section.dataset.part}`;
      item.append(a);
      list.append(item);
      main.append(story(section, opts));
    }
    nav.append(list);
    sections.forEach((section) => {
      main.querySelectorAll(`#${section.dataset.part} .demo-preview`).forEach((box) => opts.fill(box, section));
    });
    return sections.map((s) => s.dataset.part);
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
  function bindParts(root) {
    root.querySelectorAll("[data-tokens]").forEach((box) => {
      names.filter((n) => group(n) === box.dataset.tokens).forEach((n) => box.append(tokenEl(n)));
    });
    root.querySelectorAll(".ds-switch").forEach((s) => bindSwitch(s));
    root.querySelectorAll(".ds-tabs").forEach((t) => bindTabs(t));
    root.querySelectorAll("[data-menu-trigger]").forEach((trigger) => {
      const menu = root.querySelector(`#${trigger.getAttribute("aria-controls")}`);
      if (menu)
        bindMenu(trigger, menu, {
          onSelect: (item) => showToast(`Chose ${item.textContent?.trim()}`)
        });
    });
    root.querySelectorAll("[data-toast]").forEach((b) => b.addEventListener("click", () => showToast(`This is a ${b.dataset.toast} toast`, { type: b.dataset.toast })));
    root.querySelectorAll("[data-update-toast]").forEach((b) => b.addEventListener("click", () => showUpdateToast("1.2.3")));
    root.querySelectorAll("[data-theme-set]").forEach((b) => b.addEventListener("click", () => applyTheme(b.dataset.themeSet)));
    root.querySelectorAll("[data-open-settings]").forEach((b) => b.addEventListener("click", () => settings?.open()));
  }
  var settings;
  async function copy(text, what) {
    try {
      await navigator.clipboard.writeText(text);
      showToast(`${what} copied`, { type: "success" });
    } catch {
      const how = what === "Link" ? `The link is ${text}` : `Select the ${what} box and copy it by hand.`;
      showToast(`Could not copy. ${how}`, {
        type: "warning"
      });
    }
  }
  function main() {
    initToasts();
    const dialog = document.getElementById("settings");
    settings = bindSettingsDialog(dialog);
    dialog.querySelectorAll(".ds-switch").forEach((s) => bindSwitch(s));
    bindParts(document.querySelector(".demo-header"));
    buildStories(document.getElementById("parts"), document.getElementById("parts-nav"), document.getElementById("stories"), {
      fill: bindParts,
      copy: (text, what) => void copy(text, what),
      link: (id) => `${location.href.split("#")[0]}#${id}`
    });
    const target = location.hash && document.getElementById(location.hash.slice(1));
    if (target)
      target.scrollIntoView();
  }
  main();
})();
