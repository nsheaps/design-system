# Chat message

Design notes for the chat message of the call page (nsheaps/agent-workspace). The user asked for these notes on 26 December 2026, 08:12: "every page that you design, I want to see wireframes and designs and like your thought and research process into how you design the page so that you can update it over time".

The design is the demo page (`demo/index.html`, sections "Chat messages" and "Time of a message"). Open it from a file, in light and dark and in the call look. **Nobody has looked at it in a browser yet** (28 December 2026). Pictures follow when the Mac is free.

## What was asked

- **Said and typed must look different** (wish 242, 26 December, in the call): "The stuff that I'm saying seems to be coming through as a message and that's okay, but the things that I then type as a message look the same with the exception of the emoji on the left. I think we need a little bit of a better visual treatment for that."
- **Still coming in:** light grey and italic, which the user likes (wish 227).
- **A session's reply:** the written text, plus the words said where they differ. A loudspeaker at the top right appears with the mouse, "kind of like how Slack has message options there" (wish 229). Every spoken reply looks the same (wish 230). A reply can be edited (239). A link can lead to a message (236, #148).
- **The time** (26 December, 13:36, in the call): "the times [...] seem to take up a lot of space, especially on mobile. It'd be great if we could find some way to maybe put it in the box." The rules from before still hold: seconds on hover, the time is a link to the message, and no extra gap between messages of the same person.
- For every piece: no meaning by colour alone, light and dark, a phone at about 360 px, and screen readers.

The states come from the call page's list `docs/design/for-the-design-system.md`, section 2, and proposals 229, 230 and 239 in nsheaps/agent-workspace.

## What I looked at

- **Colour alone isn't enough.** [WCAG 1.4.1, use of colour](https://www.w3.org/WAI/WCAG22/Understanding/use-of-color): each difference also needs a shape, an icon or a word.
- **What appears on hover must also appear on focus** and stay while the pointer is on it: [WCAG 1.4.13](https://www.w3.org/WAI/WCAG22/Understanding/content-on-hover-or-focus). Targets should be at least 24 px, better 44 px: [WCAG 2.5.8](https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum).
- **Hover-only controls on phones:** proposal 229 chose an always-visible loudspeaker where there is no mouse; "the input decides, not the width". I kept that, using `@media (hover: none)`.
- **Time inside the bubble** is the usual pattern in phone messengers (for example WhatsApp and Telegram). I know this from general use, not from research done today, and haven't checked it against their current apps.

## Said and typed: three proposals

All three show the kind as an icon and a word in the name line ("🎙 said" / "⌨ typed", as inline SVG, not emoji), so none depends on colour.

|                     | Said                                                | Typed                                                             | For                                                                                               | Against                                                                              |
| ------------------- | --------------------------------------------------- | ----------------------------------------------------------------- | ------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------ |
| **A**               | filled bubble                                       | the same filled bubble                                            | calm; least change                                                                                | at a glance the two still look alike, which is the user's complaint                  |
| **B (recommended)** | filled, tinted bubble                               | outlined bubble (box colour, a line in the quiet colour at 4.5:1) | the difference is a shape, seen without reading; most messages in a call are spoken and stay calm | two bubble styles to learn                                                           |
| **C**               | no bubble, a transcript line with a bar at its edge | filled bubble                                                     | "said" reads like a transcript                                                                    | the spoken messages, the most common ones, lose their box; long runs look unfinished |

**Recommendation: B.** It answers the complaint directly with a second visual signal (fill against outline) and keeps the word and icon for screen readers and for colour-blind users. "Still coming in" builds on the said bubble: the same fill, with the text in grey italics.

## Time: four ideas

Each is drawn at 360 px with short and long messages, a run of three from the same person, and both sides.

|                | Where the time is                                                                                                                                      | Room it takes               | Notes                                                                                                                 |
| -------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------ | --------------------------- | --------------------------------------------------------------------------------------------------------------------- |
| **1 (chosen)** | inside the box, with the said/typed icon; the name only once per run. **Since 28 December in the top corner** (below), before that after the last line | its width on the first line | the time stays a link and shows its seconds in its title; the icon keeps the kind visible in a run without name lines |
| 2              | in the name line, once per run                                                                                                                         | one line per run            | later messages in a run have no time; on a phone there is no hover to show it                                         |
| 3              | beside the box, in the gutter                                                                                                                          | width, not height           | at 360 px the bubbles get narrower, and long messages get taller                                                      |
| 4              | today: a line above every message                                                                                                                      | one line per message        | the baseline                                                                                                          |

**The time moved to the top corner** (28 December 2026, 11:19, the user on page 1.1.8, relayed): "if my messages are in the right I want them floated to the top left so that the text flows around them but fills the box directly. I don't want them floating in the bottom right for yours you are on the left side so I want the time in the top right instead of the bottom right".

- **Where:** at the start of the first line in the user's own messages, at its end in the others: always towards the middle of the chat. The text flows around it; the strip below the text is gone.
- **How:** an empty place of the same width floats in front of the text (`data-stamp`, on the first paragraph, or on the bubble if it begins with something else). The real time stands behind the text in the markup and lies over that place. So a screen reader hears name, text, time; there is one link; and copied text has no time in it.
- **The empty place must be lower than a line.** One pixel more, and the second line is moved in as well.
- **Code, a table or a picture first:** the time gets a short line above. **A quote first, or a list in the user's own message:** it stands beside the time as a whole.
- **"Words said"** stood in that corner. It is now beside the reply, at its first line.
- Taken from what is built and tested in the call page ([agent-workspace#248](https://github.com/nsheaps/agent-workspace/pull/248), 1ceaf894). There a script sets the place's text; here it is an attribute, so a page needs no script for it.

**Recommendation at the time: 1,** together with B. The name and "said/typed" line appears once per run, and the box carries the icon and the time.

## Code within a line

The user on 28 December 2026, 12:16 (relayed): "inline code to have a different color than the normal text for default printing green red something that makes it stick out" and "The gray is also basically the same as the messages, and that's fine, but give it an outline that is a darker gray."

- **Text:** berry, `--ds-color-code`. Green already means "speaking", and a plain red looks like an error.
- **Outline:** grey, `--ds-color-code-border`, at 3:1 or more on a message. In dark it is lighter than the message, as a darker grey couldn't be seen.
- **Room:** 2px above and below. **Where it wraps,** the box has no outline and no rounding at that side, so that it looks continued on the next line (asked for on 28 December, 13:17, relayed).
- **In a link** the code keeps the link's colour. Code blocks aren't changed.
- Measured in Chrome's pictures: text 7.9 in light, 6.1 or more in dark.

**A second user is coming:** the project GitHub 2 is to use this design system too (the user, 28 December, 12:47, relayed). So names and parts here stay free of what belongs to the call page alone. Nothing is built for it yet.

## The parts and their states

| State                                 | How it shows (besides colour)                                                                                                                    | Markup                                              |
| ------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------ | --------------------------------------------------- |
| Said                                  | filled bubble, microphone and "said"                                                                                                             | `.ds-msg--user[data-kind=said]`                     |
| Still coming in                       | grey italic text, "still coming in"                                                                                                              | `[data-state=interim]`                              |
| Not understood for certain            | a note below                                                                                                                                     | `.ds-msg-note`                                      |
| Typed                                 | outlined bubble, keyboard and "typed"                                                                                                            | `[data-kind=typed]`                                 |
| Typed as a comment on a task          | "on <task>" in the name line                                                                                                                     | a link in `.ds-msg-meta`                            |
| Not sent yet                          | dashed edge, "not sent yet"                                                                                                                      | `[data-state=pending]`                              |
| A session's reply                     | a box with a line, on the left                                                                                                                   | `.ds-msg--agent`                                    |
| Said differently, cut off             | "said differently" / ■ "cut off" in the name line; "Words said" shows the words, with ■ where the user began to talk and the rest struck through | `.ds-msg-words-btn`, `.ds-msg-words`, `.ds-msg-cut` |
| Being said, waiting, only written     | words in the name line                                                                                                                           | `.ds-msg-said`                                      |
| Not said at all                       | hidden behind a thin "1 reply not said" line; shown dashed and grey                                                                              | `.ds-msg-unsaid`, `[data-said=not]`                 |
| Edited                                | "edited" in the name line                                                                                                                        | `.ds-msg-edited`                                    |
| A link led here                       | a 3 px frame for about 5 seconds                                                                                                                 | `highlightMessage(el)`                              |
| The linked message isn't in this chat | one sentence in a small box                                                                                                                      | `.ds-msg-tip`                                       |

**Keyboard and screen readers:** "Words said" is a real button with `aria-expanded`, and the focus stays on it. Where there is a mouse it is invisible until the message is hovered or the button has focus; where there is no mouse it is always shown at the same place and tapped (44 px hit area). Mode "always": `data-ds-words="always"` on the `.ds-chat` keeps the words said open under every reply that has them and hides the button. The stop mark (a filled square) has hidden words ("you began to talk here"). The time inside the box has hidden words too ("said at").

## Open

- The user hasn't chosen yet: B or another proposal. For the time they named the place themselves (above).
- Proposal 229 moves through the times with the arrow keys, as one Tab stop. That is page behaviour and isn't built here.
- Per-person colours for names and bubbles (wishes 111, 197) stay the page's. `--ds-color-msg-said-bg` can be set per person.
- Pictures of every idea, in light and dark, once the Mac is free.
