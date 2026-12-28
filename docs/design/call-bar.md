# Call bar

Parts for the new call controls of the voice call page. Asked for by the call page's
designer (des-call-page) on 2026-12-27, from the user's hand sketches:
[`parts.md`](https://github.com/nsheaps/agent-workspace/blob/bbdf3bd0/docs/design/call-page/controls/parts.md)
in nsheaps/agent-workspace (wish 339), with `parts.js` (`NEW`) as CSS. The first building
step (`step-1.md` there: the bar moves to the bottom middle) needs all of them except the
button to hold in its "REC" state.

## The approved state (28 December 2026)

The user approved the call controls on 28 December ("I approve of those changes"). What changed since the first draft; where
this page says something else further down, this section counts:

- **Only circles in the pill.** The name is a bubble, with the mouse or the keyboard on the circle. The pill is 74px high
  (66 on a phone), and without its text lines.
- **The pill is as wide as the people in it.** "as people join, it should grow, and as people leave, it should shrink."
  `arrangeCircles()` does that. A page only says who is there; the user is always last.
- **Too many for the screen:** the circles first get smaller (56 to 32px, 48 to 32 on a phone), then stand in up to four
  rows (32 to 24px), and only then comes a number. `fitCircles()` works it out. The page
  chooses who keeps a circle: first whoever needs the user, then whoever is speaking.
- **At work:** nine tenths of the ring, turning (`data-working`). **Idle:** the whole ring. Their words are only heard.
- **Compacting, restarting, needs you:** a word on the pill's lower edge. Where two such words would touch each other, the
  page has to hide the less important one; that isn't part of this.
- **Each person keeps their colour,** in the ball: six colours (`data-person="1"` to `"6"`), from the 7th person with a hole,
  from the 13th only a half (`data-mark="hole"`, `"half"`). The ring says how somebody stands, so colour is never alone.
- **Bubbles below the buttons,** with a mouse, and the bar has the room for it below. A person's bubble stays above the circle. Asked for on 28 December, after the approval.
- **Push to talk** is a switch in the three dots' menu, off at first and kept on the device. When it's on, the hold button
  stands in the place of Mute, and the bar has no other button for it. The switch is the page's part.
- **"Hang up" and "Leave chat"** are two things in the same place: the first ends only the voice, the second leaves the
  chat. The page has to ignore "Leave chat" for one second after hanging up, or a second press would leave the chat too.
- **"REC"** (`.ds-rec-sign`) between Hang up and the pill, with a second line in its bubble (`<small>`). How it looks while
  it records isn't here yet: the page doesn't record so far.

**Where it's from:** the call page's built and tested block, [agent-workspace#233](https://github.com/nsheaps/agent-workspace/pull/233)
at f855fe07, its calculation (`view-bar.ts`), and four small changes with the six colours,
[agent-workspace#261](https://github.com/nsheaps/agent-workspace/pull/261) at 073d4dd8. **What differs from the page, on purpose:** classes such as `rows`, `tight`, `again`, `half`, `working` became
`.ds-pill--rows`, `.ds-pill--tight`, `data-mark` and `data-working`; the bubbles at the bar's ends are found by their
place, not by an id. A phone on its side stays the page's own.

## What maps to what

| Drawing                 | Here                                                                                                       |
| ----------------------- | ---------------------------------------------------------------------------------------------------------- |
| Bar, space around it    | `.ds-callbar`, `.ds-callbar-stand`                                                                         |
| Small round button      | `.ds-round`                                                                                                |
| Small, leaving the call | `.ds-round--leave`                                                                                         |
| Small, on (muted)       | `.ds-round[aria-pressed='true']`                                                                           |
| Big (call)              | `.ds-round--big`, label `.ds-round-label` (touch only)                                                     |
| To hold                 | `.ds-round--hold`, label `.ds-round-label`                                                                 |
| Speech bubble           | `.ds-bubble` inside the button, `bindBubbles()` for Escape                                                 |
| Pill with circles       | `.ds-pill`, `.ds-person` (`--me`, `data-person`, `data-mark`), its name in a `.ds-bubble`, `.ds-pill-more` |
| The circle              | `.ds-presence[data-state]`, `.ds-presence-dot`, `setVoiceLevel()`                                          |
| Icons                   | `createIcon()` / `iconMarkup()` (PR #8)                                                                    |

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
- **Joining on the big button** (`aria-busy="true"`): the line becomes the track colour
  and an amber arc (`--ds-color-ring-waiting`) turns on it, like the joining ring of a
  person (`data-state="joining"`). Amber, not green, at the designer's word: green means
  "in the call". With reduced motion it keeps turning, three times slower, because it
  carries a meaning.
- **Waiting:** a dotted ring in the waiting colour, no dot. The dot is only there for
  someone who can be heard (`in`, `talking`), as on today's page.
- **Held** (`aria-pressed="true"` on the button to hold): inverted, as today. "REC" waits
  until the user says what it means.
- **Windows high contrast** (`forced-colors: active`): every round button, the pill and
  the bar get a line in the button text colour; "on" buttons use the system's highlight
  colours; the speech bubble gets a line.
- **Touch screens** are found with `(hover: none)`. A page can force the touch look with
  `data-ds-pointer="touch"` on any parent; the demo uses it for pictures.

## Added after the first draft (2026-12-27)

From the designer and from the engineer building step 1 (eng call page):

- **State word under an agent's name** (the user asked for it there):
  `.ds-person-state[data-state]`, 10.5px italic, one line. idle (quiet), talking (green),
  working (the look's blue), compacting and restarting (amber), needs-you (red;
  `needs-user` works too). People have none. Meanwhile the circle is `joining`.
- **Name and state word spill 8px past the circle on each side**, so "compacting" fits in
  full beside a 43px circle on a phone.
- **Pill height:** at least 92px (82 on a phone), or circle + `--ds-pill-lines`
  (2.25rem, 2.125rem on a phone) when text is large. The space around the bar grows by
  half of what the lines grew (`--ds-pill-rise`).
- **Pill width** at least 224px on wide screens (`--ds-pill-min-width`), room for three
  circles, so nothing moves when the first person joins.
- **iPhone:** below the bar the larger of the drawn space and the safe area + 14px.
- **"+4" can be a `<button class="ds-pill-more">`:** 44px high, at least 38px wide, focus
  ring, no line. Give it a name such as "4 more people".
- `:has(> :nth-child(3))` and `:has(.ds-round--hold)` count hidden elements: take hidden
  ones out of the page instead.

## Answered by the designer

1. The bubble may stay unhoverable: it only repeats the button's name, and a press on it
   must never hang up.
2. Bubble at the window's edges: Hang up sits at the left end, the bar is in the middle on
   a computer, and touch screens show no bubble.
3. Push to talk keeps the stand-in (nearest to the user's sketch); the three candidates
   don't fit.
4. Door: `logout`. `doorOpen` stays in the set.
5. The bubble and `.ds-msg-tip` stay two parts.
6. The colours taken from the call look are fine.

## Tested and not tested

Tested in jsdom: Escape hides a bubble and the next focus or pointer move brings it back;
a bubble meant to stay shown stays; the voice level is kept between 0 and 1; the touch
rules, the reduced-motion arc, the high-contrast lines, the big button's green, the state
word colours, amber joining, the pill's growth, the safe area and the "+4" button's size
exist in the CSS.

Looked at in Chrome without a window on 28 December at bd02dd38, 1280, 390 and 320 px wide, with 3, 5, 9
and 20 people: every circle is inside the pill and the bar inside its place. Later the same day in light colours, with
the half ball and the soft ring under the mouse. Not looked at: the bubbles below the buttons here (only in
the call page's drawing), the rounded sizes of small balls, Safari and real devices. In the demo, a wide bar scrolls sideways in its panel.

**A second user is coming:** the project GitHub 2 is to use this design system too (the user, 28 December, 12:47, relayed). So names and parts here stay free of what belongs to the call page alone. Nothing is built for it yet.
