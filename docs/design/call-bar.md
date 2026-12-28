# Call bar

Parts for the new call controls of the voice call page. Asked for by the call page's
designer (des-call-page) on 2026-12-27, from the user's hand sketches:
[`parts.md`](https://github.com/nsheaps/agent-workspace/blob/bbdf3bd0/docs/design/call-page/controls/parts.md)
in nsheaps/agent-workspace (wish 339), with `parts.js` (`NEW`) as CSS. The first building
step (`step-1.md` there: the bar moves to the bottom middle) needs all of them except the
button to hold in its "REC" state.

## What maps to what

| Drawing                         | Here                                                                  |
| ------------------------------- | --------------------------------------------------------------------- |
| Bar, space around it            | `.ds-callbar`, `.ds-callbar-stand`                                    |
| Small round button              | `.ds-round`                                                           |
| Small, leaving the call         | `.ds-round--leave`                                                    |
| Small, on (muted, push to talk) | `.ds-round[aria-pressed='true']`                                      |
| Big (call)                      | `.ds-round--big`, label `.ds-round-label` (touch only)                |
| To hold                         | `.ds-round--hold`, label `.ds-round-label`                            |
| Speech bubble                   | `.ds-bubble` inside the button, `bindBubbles()` for Escape            |
| Pill with circles               | `.ds-pill`, `.ds-person` (`--me`), `.ds-person-name`, `.ds-pill-more` |
| The circle                      | `.ds-presence[data-state]`, `.ds-presence-dot`, `setVoiceLevel()`     |
| Icons                           | `createIcon()` / `iconMarkup()` (PR #8)                               |

Sizes are tokens (`--ds-callbar-*`, `--ds-pill-*`, `--ds-presence-size`, `--ds-round-*`),
so a page can change one without new CSS. The phone sizes (up to 40rem) and "from three
circles on" are set in `components.css`, as in the drawing.

## Colours: taken from the call look where one fits

The designer asked to take an existing value where it fits, and to say what changes.

| Drawing                             | Here                                             | Why                                                                                                                 |
| ----------------------------------- | ------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------- |
| Circle green `#15803d` / `#4ade80`  | `--ds-color-ring-talking`: `#1c8f3f` / `#58d17c` | the rings of today's page (look 227: the old page wins); 4.2 / 8.3 on the box, enough for a ring                    |
| Big button green, the same          | `--ds-color-round-call`: `#15803d` / `#4ade80`   | kept as drawn: its "Call" label on touch screens is 13.6px text and needs 4.5:1; the ring green gives 4.16 on white |
| Red `#c81e1e` / `#ff8a85`           | `--ds-color-danger`: `#b3261e` / `#ff8f85`       | the call look's red; on the grey circle 5.3 / 4.8 (drawing: 4.6 / 4.7)                                              |
| Quiet `#5f6673` / `#a9a9b2`         | `--ds-color-text-muted`: `#5a6864` / `#9caba6`   | the call look's quiet colour; dashed circle on the box 5.8 / 6.7                                                    |
| Grey circle, light green, pill line | new tokens with the drawn values                 | `--ds-color-round-hover`, `--ds-color-round-call-hover-bg`, `--ds-color-pill-border`                                |
| Filled: text colour, page colour    | `--ds-color-inverted-bg` / `-text`               | the same values as Unmute today                                                                                     |

## Not drawn: decided here, open to the designer

- **Focus:** the call look's 3px blue ring, 2px away from the button, on every round
  button and on a circle that is a button. On the button to hold the ring sits on the bar,
  not on the green (blue on green would be 1.05:1).
- **Switched off** (`disabled` or `aria-disabled="true"`): half see-through, no hover.
- **Joining on the big button** (`aria-busy="true"`): the green line becomes the track
  colour and a green arc turns on it, like the joining ring of a person
  (`data-state="joining"`). With reduced motion it keeps turning, three times slower,
  because it carries a meaning.
- **Waiting:** a dotted ring in the waiting colour, with a still dot.
- **Held** (`aria-pressed="true"` on the button to hold): inverted, as today. "REC" waits
  until the user says what it means.
- **Windows high contrast** (`forced-colors: active`): every round button, the pill and
  the bar get a line in the button text colour; "on" buttons use the system's highlight
  colours; the speech bubble gets a line.
- **Touch screens** are found with `(hover: none)`. A page can force the touch look with
  `data-ds-pointer="touch"` on any parent; the demo uses it for pictures.

## Open points

1. The speech bubble can't be hovered: it lives inside its button, so a click on it would
   press the button ("Hang up"). It has `pointer-events: none` and repeats the button's
   name, which screen readers already hear. Moving it out of the button would need script
   to place it.
2. Near the edge of a narrow window the bubble of the first or last button may be cut
   off. Not seen yet: no browser look so far.
3. The push-to-talk icon is a stand-in; three Material candidates are in `icons`.
4. Door: `logout` as drawn, `doorOpen` as an alternative.
5. "+4" is plain text. If it opens a list (step-1.md: Debug, or the list of devices), it
   becomes a button; it then needs the focus ring and a name such as "4 more people".

## Tested and not tested

Tested in jsdom: Escape hides a bubble and the next focus or pointer move brings it back;
a bubble meant to stay shown stays; the voice level is kept between 0 and 1; the touch
rules, the reduced-motion arc, the high-contrast lines and the big button's green exist in
the CSS. Not looked at in a real browser yet, so no pictures and nothing measured on a
device.
