# design-system

The look, the tokens and reusable UI parts for nsheaps apps, taken from
[Cept](https://github.com/nsheaps/cept). The parts work without React: plain CSS plus small
TypeScript modules with no dependencies, with keyboard and screen reader support.

First version: quick, not complete. See [What's not here yet](#whats-not-here-yet).

## What's here

| Path                  | What                                                                                |
| --------------------- | ----------------------------------------------------------------------------------- |
| `src/tokens.css`      | Design tokens as CSS custom properties (`--ds-*`), light and dark                   |
| `src/components.css`  | Class-based styles for the parts (`.ds-*`)                                          |
| `src/looks/call.css`  | The call look: the old voice call page's colours, type and controls (opt-in)        |
| `src/js/*.ts`         | Behaviour: switch, tabs, menu, toasts, settings window, theme (`src/js/index.ts`)   |
| `demo/index.html`     | Every token and part in light and dark, side by side. Open it straight from a file. |
| `demo/demo.bundle.js` | Built demo script (committed so the page opens from a file without a build step)    |
| `test/parts.test.ts`  | Vitest + jsdom tests for keyboard/ARIA behaviour and token coverage                 |

### Tokens

- **Colour**: surfaces, text, lines, accent, danger/success, toast status colours, the dark
  "update" pill. Every colour uses `light-dark()`, so one declaration covers both themes.
- **Spacing** `--ds-space-*`, **type** `--ds-font-*`, `--ds-text-*`, `--ds-weight-*`,
  `--ds-leading-*`, **radius** `--ds-radius-*`, **shadow** `--ds-shadow-*`, **motion**
  `--ds-duration-*`, all multiplied by `--ds-motion-scale` (five steps with `data-ds-motion="slowest|slower|normal|faster|fastest"`: 2, 1.5, 1, 0.67, 0.4; 0 under `prefers-reduced-motion`, which wins; JS reads it with `motionScale()`), **layers** `--ds-z-*`.

**Theme**: follows the OS by default. Force it with class `dark`/`light` (Cept's convention) or
`data-theme="dark|light"` on `<html>` or on any element. Themes nest, which is how the demo
shows both side by side. `applyTheme('dark' | 'light' | 'system')` sets the class for you.
Needs a browser with `light-dark()` (Chrome/Edge 123+, Firefox 120+, Safari 17.5+).

**Looks**: a look changes the token values but keeps the names. Cept's look is the default.
`src/looks/call.css` is the old voice call page (agent-workspace, wish 227): green main
colour, filled red Hang up, page `#f3f5f4` / `#111816`, text 17px, controls 52px high with
12px corners, a 3px blue focus ring, 44px icon buttons. Load it after `tokens.css` and set
`data-ds-look="call"` on `<html>` or any element; it nests and works with light and dark.
The call page's own tokens (`--ds-color-call*`, `--ds-color-hangup*`, `--ds-color-state-*`,
`--ds-color-ring-*`, `--ds-control-*`, `--ds-talk-*`) are in `tokens.css` with defaults
that match Cept, so the parts work without the look too.

### Parts and where they come from in Cept

| Part                                | Classes / function                                                                                                                        | Cept source                                                                                                                                              |
| ----------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Tokens                              | `tokens.css`                                                                                                                              | `packages/ui/src/styles/globals.css` (Tailwind entry) and the hard-coded values in `packages/ui/src/components/*/*-styles.css`                           |
| Update toast                        | `.ds-update-toast`, `showUpdateToast(version)`                                                                                            | `packages/web/src/UpdateToast.tsx`                                                                                                                       |
| Toasts (info/success/warning/error) | `.ds-toast*`, `showToast(text, { type })`                                                                                                 | `packages/ui/src/components/shared/Toast.tsx`, `shared/toast-styles.css`                                                                                 |
| Settings window, tabs on the left   | `.ds-dialog*`, `.ds-tabs`, `.ds-tab`, `bindSettingsDialog()`                                                                              | `packages/ui/src/components/settings/SettingsModal.tsx`, `settings/settings-styles.css`                                                                  |
| Tabs                                | `bindTabs(tablist)`                                                                                                                       | same (`.cept-settings-tabs`)                                                                                                                             |
| Sliding switch, setting row         | `.ds-switch`, `.ds-setting-row`, `bindSwitch()`/`createSwitch()`                                                                          | `settings/SettingsModal.tsx` (`.cept-settings-switch`, `.cept-settings-toggle-row`)                                                                      |
| Buttons                             | `.ds-btn` + `--primary`, `--danger`, `--ghost`, `--icon`, `--icon-boxed`                                                                  | `settings/settings-styles.css` (`.cept-settings-action-btn`, `-danger-btn`, `-close`), `app-menu/app-menu-styles.css` (trigger)                          |
| Menu                                | `.ds-menu*`, `.ds-badge`, `bindMenu(trigger, menu)`                                                                                       | `packages/ui/src/components/app-menu/` (`app-menu-styles.css`)                                                                                           |
| Theme                               | `applyTheme()`                                                                                                                            | `settings/useTheme.ts`                                                                                                                                   |
| Call controls, status text          | `.ds-btn--call`, `--hangup`, `--control`, `--talk`, `.ds-status`                                                                          | new, for the voice call page; `aria-pressed="true"` inverts `--control` (Unmute) and `--talk` (held)                                                     |
| Chat messages                       | `.ds-chat`, `.ds-msg*`, `bindMessages(chat)`, `highlightMessage()`                                                                        | new, for the call page: said vs typed, replies with "Words said", cut off, not said, edited, time in the box; see `docs/design/chat-message.md`          |
| Task links, preview                 | `.ds-task-link[data-task-state]`, `.ds-spinner`, `.ds-table`, `bindTaskPreviews()`                                                        | new, for the call page (wish 240): being made (wheel + words), still being added (grey italic, dotted), settled, no task yet; preview on hover and focus |
| Slider                              | `.ds-slider*`, `bindSlider(root, { format, onInput, onChange })`                                                                          | new, for the call page's settings: native range input, value, end words, default mark, "Back to the default"                                             |
| Refused change                      | `.ds-setting-message--refused`                                                                                                            | new: one sentence under a setting ("Not changed: …"), with `role="status"`                                                                               |
| Choice list                         | `createChoiceList({ label, items, value, on… })`                                                                                          | new, for the call page's voices: radios, a hear button per row, missing → install question, progress with Stop, Try again                                |
| Text field, native select           | `.ds-input`, `.ds-select`, `.ds-select-row`                                                                                               | new; on a phone a voice is chosen with the native select and a separate "Hear this voice" button                                                         |
| Framed box                          | `.ds-panel`                                                                                                                               | new, for the frame around the call page's chat                                                                                                           |
| Icons                               | `.ds-icon`, `createIcon(name)`, `iconMarkup(name)`, `icons`                                                                               | Material Symbols (Outlined, filled, 24px), Apache 2.0; `pushToTalk` is a stand-in                                                                        |
| Call bar                            | `.ds-callbar`, `.ds-round` (+ `--leave`, `--big`, `--hold`), `.ds-bubble`, `.ds-pill`, `.ds-presence`, `bindBubbles()`, `setVoiceLevel()` | new, for the call controls; see `docs/design/call-bar.md`                                                                                                |

The values match Cept's computed styles (light and dark, including hover). The parts need
`box-sizing: border-box`, which Cept gets from Tailwind's reset; `components.css` sets it on
every `ds-*` element. The primary button is Cept's `.cept-wizard-primary-btn`
(`settings/settings-styles.css`). The `.ds` base class gives the app shell's background
(`bg-white dark:bg-gray-900` in `App.tsx`) and Tailwind's font list and 1.5 line height.

Deliberate differences from Cept:

| What                         | Cept                           | Here                                                           | Why                                                                    |
| ---------------------------- | ------------------------------ | -------------------------------------------------------------- | ---------------------------------------------------------------------- |
| Class names                  | `cept-*`, `.dark .x` overrides | `ds-*`, tokens with `light-dark()`                             | one shared system; one declaration per colour                          |
| Update toast                 | inline styles                  | classes                                                        | works under `style-src 'self'`                                         |
| Tabs, menu, switch           | plain buttons                  | WAI-ARIA tabs / menu button / switch, keyboard as listed below | keyboard and screen reader support                                     |
| Settings window              | `div` overlay                  | native modal `<dialog>`                                        | focus stays inside, Escape, focus return, inert page, from the browser |
| Toasts while the window open | above the window (z-index)     | moved inside the open `<dialog>`, back to `<body>` on close    | a modal `<dialog>` is in the top layer, which no z-index can reach     |
| Toast timer                  | fixed 5s                       | pauses while hovered or focused                                | WCAG 2.2.1 (timing adjustable)                                         |
| Danger menu item hover       | `!important`                   | a selector as specific as the grey hover                       | same look, no `!important`                                             |
| Status text colour           | (new)                          | muted grey, 4.8:1 on white                                     | the subtle grey was 2.5:1                                              |
| Call button green            | (new)                          | `#15803d`, 5:1 with white text                                 | Cept's success green `#16a34a` is 3.3:1                                |
| Call / hang-up / status      | none                           | new parts from the same tokens                                 | asked for by the voice call page                                       |

### Keyboard and screen readers

- **Switch**: a native `<button role="switch" aria-checked>`; Space/Enter toggle. Label it
  with `aria-labelledby` or `aria-label`. Wrap the row in `<label class="ds-setting-row">` so
  a click anywhere on it toggles, as in Cept.
- **Tabs**: `role=tablist/tab/tabpanel`, `aria-orientation` follows the layout, one tab in the Tab order, Up/Down/Left/Right move and
  select (wrapping), Home/End.
- **Menu**: Enter/Space/Down open on the first item, Up opens on the last, arrows/Home/End move,
  Enter/Space choose, Escape closes and returns focus, Tab or a click outside closes.
  `aria-disabled="true"` items stay focusable but can't be chosen.
- **Settings window**: native modal `<dialog>`, full screen with tabs on top at 640px and
  below (as Cept): focus stays inside, Escape closes, focus returns
  to the opener; a click on the backdrop or any `[data-ds-close]` closes.
- **Toasts**: one `role=status` live region, created up front by `initToasts()`, moved into an
  open modal `<dialog>` so it stays on top and usable; errors are
  `role=alert`; each has a labelled dismiss button; auto-dismiss pauses on hover and focus.
- **Choice list**: native radios in a `<fieldset>` with a `<legend>`, so it is one Tab stop
  with arrow keys, and disabled rows ("not on this Mac") are skipped and say why
  (`aria-describedby`). Choosing a missing voice doesn't choose it: the current choice stays,
  and the row shows a question with size, source and licence, "Install" and "Not now". A
  screen reader hears the question through a status region. Only the focused row's hear
  button is in the Tab order. It has `aria-pressed` and a label ("Hear Imogen" / "Stop
  Imogen"), and its icons are inline SVG, not emoji. From 8 rows a search field filters
  them; the current choice always stays visible. Rows are at least 44px high, and long names
  wrap.
- **Slider**: a native `<input type="range">` with a `<label>`, so arrows, Page Up/Down,
  Home/End, touch and the slider role come from the browser. `bindSlider` keeps the visible
  `<output>` and `aria-valuetext` in step (give `valueText` for words a screen reader says,
  e.g. "1.2 times"). Point `aria-describedby` at the end words and the note. `onInput` fires
  while dragging and `onChange` once on letting go. "Back to the default" shows only while
  the value differs, and after a click the focus goes back to the slider. A changed value is
  bold, so it doesn't depend on colour. The input is 44px high for a finger, and sideways
  drags don't scroll the page.
- Focus ring on every control (`:focus-visible`), `forced-colors` support for the switch and slider.

## Use from a plain HTML + TypeScript page

No package is published. Copy `src/` into the app at a fixed commit (or vendor this repo).
No web fonts, CDN, inline styles or inline scripts are needed, so it works under
`style-src 'self'; script-src 'self'`.

```html
<link rel="stylesheet" href="/ds/tokens.css" />
<link rel="stylesheet" href="/ds/components.css" />
<body class="ds">
  <button type="button" class="ds-btn ds-btn--primary" id="open">Settings</button>
  <dialog class="ds-dialog" id="settings" aria-labelledby="st">…see demo/index.html…</dialog>
  <script type="module" src="/app.js"></script>
</body>
```

```ts
// app.ts — bundle with Bun (bun build app.ts --outdir dist) or any ESM bundler
import { bindSettingsDialog, bindSwitch, initToasts, showToast, showUpdateToast } from './ds/js/index';

initToasts();
const settings = bindSettingsDialog(document.querySelector<HTMLDialogElement>('#settings')!);
document.querySelector('#open')!.addEventListener('click', settings.open);
document.querySelectorAll<HTMLElement>('.ds-switch').forEach((s) =>
  bindSwitch(s, { onChange: (on) => showToast(on ? 'On' : 'Off', { type: 'success' }) }),
);
showUpdateToast('1.2.3');
```

Every `bind*` function returns a handle with `destroy()` to remove its listeners.

## Use from React

Import the two CSS files once, use the classes in JSX, and bind behaviour in an effect:

```tsx
import '@nsheaps/design-system/tokens.css';
import '@nsheaps/design-system/components.css';
import { useEffect, useRef } from 'react';
import { bindMenu } from '@nsheaps/design-system';

export function AppMenu() {
  const trigger = useRef<HTMLButtonElement>(null);
  const menu = useRef<HTMLDivElement>(null);
  useEffect(() => bindMenu(trigger.current!, menu.current!).destroy, []);
  return (
    <div className="ds-menu-wrapper">
      <button ref={trigger} className="ds-btn" aria-controls="app-menu">Menu</button>
      <div ref={menu} id="app-menu" className="ds-menu" role="menu" hidden>
        <button className="ds-menu-item" role="menuitem">Settings</button>
      </div>
    </div>
  );
}
```

For a switch whose state React owns, skip `bindSwitch` and render
`aria-checked={on} onClick={() => setOn(!on)}` yourself; the CSS keys off `aria-checked`.

## Development

Uses [Bun](https://bun.sh). Tooling is a small subset of Cept's: Prettier (Cept's config),
ESLint with typescript-eslint, `tsc --noEmit`, Vitest + jsdom.

```sh
bun install
bun run check        # format:check + lint + typecheck + test
bun run format       # prettier --write
bun run build:demo   # rebuild demo/demo.bundle.js after changing src/js or demo/demo.ts
```

TypeScript is pinned to 6.x because typescript-eslint does not support TypeScript 7 yet.

## What's not here yet

- Task list (pending / running / done), asked for by the voice call page.
- The rest of Cept: sidebar, editor, command palette, search, database views, git UI.
- A proper push-to-talk icon (`pushToTalk` only holds the place; three Material candidates are in `icons`).
- Visual regression tests; tests run in jsdom only (no real-browser keyboard or screen
  reader runs), and `<dialog>` behaviour is not unit-tested because jsdom lacks it.

## License

MIT, see [LICENSE](LICENSE). The icon shapes in `src/js/icons.ts` (all but `pushToTalk`)
are copied unchanged from [Material Symbols](https://github.com/google/material-design-icons),
Copyright Google, under the Apache License 2.0, see
[LICENSE-material-symbols](LICENSE-material-symbols).

Parts are taken from Cept, which carries this notice:

```
MIT License

Copyright (c) 2026 Nathan Heaps

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
```
