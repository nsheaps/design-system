/**
 * Icons for the call page: shapes of Material Symbols (Outlined, filled, 24px), copied
 * unchanged from github.com/google/material-design-icons (Apache License 2.0, see README).
 * Each name in the comment is the Material Symbols name. The one exception is pushToTalk,
 * a stand-in drawn by the call page's designer until a proper icon is chosen.
 *
 * Icons fill with currentColor and are hidden from screen readers: the button around one
 * carries the name (aria-label).
 */

const MATERIAL = '0 -960 960 960';

export interface IconShape {
  viewBox: string;
  d: string;
}

export const icons = {
  /** Handset: call, join (Material Symbols "call") */
  call: {
    viewBox: MATERIAL,
    d: 'M798-120q-125 0-247-54.5T329-329Q229-429 174.5-551T120-798q0-18 12-30t30-12h162q14 0 25 9.5t13 22.5l26 140q2 16-1 27t-11 19l-97 98q20 37 47.5 71.5T387-386q31 31 65 57.5t72 48.5l94-94q9-9 23.5-13.5T670-390l138 28q14 4 23 14.5t9 23.5v162q0 18-12 30t-30 12Z',
  },
  /** Handset lying down: leave the call, hang up (Material Symbols "call_end") */
  callEnd: {
    viewBox: MATERIAL,
    d: 'M480-640q118 0 232.5 47.5T916-450q12 12 12 28t-12 28l-92 90q-11 11-25.5 12t-26.5-8l-116-88q-8-6-12-14t-4-18v-114q-38-12-78-19t-82-7q-42 0-82 7t-78 19v114q0 10-4 18t-12 14l-116 88q-12 9-26.5 8T136-304l-92-90q-12-12-12-28t12-28q88-95 203-142.5T480-640Z',
  },
  /** Door with an arrow: leave the room (Material Symbols "logout") */
  logout: {
    viewBox: MATERIAL,
    d: 'M200-120q-33 0-56.5-23.5T120-200v-560q0-33 23.5-56.5T200-840h280v80H200v560h280v80H200Zm440-160-55-58 102-102H360v-80h327L585-622l55-58 200 200-200 200Z',
  },
  /** Open door: a clearer "leave the room" to try (Material Symbols "door_open") */
  doorOpen: {
    viewBox: MATERIAL,
    d: 'M120-120v-80h80v-560q0-33 23.5-56.5T280-840h400q33 0 56.5 23.5T760-760v560h80v80H120Zm480-80h80v-560H500v-44q44 8 72 41t28 77v486ZM440-440q17 0 28.5-11.5T480-480q0-17-11.5-28.5T440-520q-17 0-28.5 11.5T400-480q0 17 11.5 28.5T440-440Z',
  },
  /** Three dots, upright: room settings, menu (Material Symbols "more_vert") */
  moreVert: {
    viewBox: MATERIAL,
    d: 'M480-160q-33 0-56.5-23.5T400-240q0-33 23.5-56.5T480-320q33 0 56.5 23.5T560-240q0 33-23.5 56.5T480-160Zm0-240q-33 0-56.5-23.5T400-480q0-33 23.5-56.5T480-560q33 0 56.5 23.5T560-480q0 33-23.5 56.5T480-400Zm0-240q-33 0-56.5-23.5T400-720q0-33 23.5-56.5T480-800q33 0 56.5 23.5T560-720q0 33-23.5 56.5T480-640Z',
  },
  /** Microphone: hold to talk (Material Symbols "mic") */
  mic: {
    viewBox: MATERIAL,
    d: 'M480-400q-50 0-85-35t-35-85v-240q0-50 35-85t85-35q50 0 85 35t35 85v240q0 50-35 85t-85 35Zm-40 280v-123q-104-14-172-93t-68-184h80q0 83 58.5 141.5T480-320q83 0 141.5-58.5T680-520h80q0 105-68 184t-172 93v123h-80Z',
  },
  /** Microphone crossed out: mute, muted (Material Symbols "mic_off") */
  micOff: {
    viewBox: MATERIAL,
    d: 'm710-362-58-58q14-23 21-48t7-52h80q0 44-13 83.5T710-362ZM592-482 360-714v-46q0-50 35-85t85-35q50 0 85 35t35 85v240q0 11-2.5 20t-5.5 18ZM440-120v-124q-104-14-172-92.5T200-520h80q0 83 58.5 141.5T480-320q34 0 64.5-10.5T600-360l57 57q-29 23-63.5 38.5T520-244v124h-80Zm352 64L56-792l56-56 736 736-56 56Z',
  },
  /** Candidate for push to talk: microphone with three dots (Material Symbols "settings_voice") */
  settingsVoice: {
    viewBox: MATERIAL,
    d: 'M320 0q-17 0-28.5-11.5T280-40q0-17 11.5-28.5T320-80q17 0 28.5 11.5T360-40q0 17-11.5 28.5T320 0Zm160 0q-17 0-28.5-11.5T440-40q0-17 11.5-28.5T480-80q17 0 28.5 11.5T520-40q0 17-11.5 28.5T480 0Zm160 0q-17 0-28.5-11.5T600-40q0-17 11.5-28.5T640-80q17 0 28.5 11.5T680-40q0 17-11.5 28.5T640 0ZM480-400q-50 0-85-35t-35-85v-240q0-50 35-85t85-35q50 0 85 35t35 85v240q0 50-35 85t-85 35Zm-40 280v-124q-104-14-172-92.5T200-520h80q0 83 58.5 141.5T480-320q83 0 141.5-58.5T680-520h80q0 105-68 183.5T520-244v124h-80Z',
  },
  /** Candidate for push to talk (Material Symbols "interpreter_mode") */
  interpreterMode: {
    viewBox: MATERIAL,
    d: 'M820-300q-25 0-42.5-17.5T760-360v-100q0-25 17.5-42.5T820-520q25 0 42.5 17.5T880-460v100q0 25-17.5 42.5T820-300Zm-20 140v-62q-51-8-85.5-46.5T680-360h40q0 42 29 71t71 29q42 0 71-29t29-71h40q0 53-34.5 91.5T840-222v62h-40ZM360-480q-66 0-113-47t-47-113q0-66 47-113t113-47q14 0 27.5 2t26.5 7q-26 31-40 69.5T360-640q0 43 14 81.5t40 69.5q-13 5-26.5 7t-27.5 2ZM40-160v-111q0-34 17-63t47-44q38-20 82.5-34.5T284-435q-40 28-62 71t-22 93v111H40Zm560-320q-66 0-113-47t-47-113q0-66 47-113t113-47q66 0 113 47t47 113q0 66-47 113t-113 47ZM280-160v-111q0-34 17-63t47-44q51-26 115.5-44T600-440q12 0 23.5.5T646-438q-42 76-16 158t103 120H280Z',
  },
  /** Candidate for push to talk: a head speaking (Material Symbols "record_voice_over") */
  recordVoiceOver: {
    viewBox: MATERIAL,
    d: 'm798-322-62-62q44-41 69-97t25-119q0-63-25-118t-69-96l62-64q56 53 89 125t33 153q0 81-33 153t-89 125ZM670-450l-64-64q18-17 29-38.5t11-47.5q0-26-11-47.5T606-686l64-64q32 29 50 67.5t18 82.5q0 44-18 82.5T670-450Zm-310 10q-66 0-113-47t-47-113q0-66 47-113t113-47q66 0 113 47t47 113q0 66-47 113t-113 47ZM40-120v-112q0-33 17-62t47-44q51-26 115-44t141-18q77 0 141 18t115 44q30 15 47 44t17 62v112H40Z',
  },
  /** Stand-in for push to talk (microphone on a base), not from Material Symbols. Replace. */
  pushToTalk: {
    viewBox: '0 0 24 24',
    d: 'M12 11a2.5 2.5 0 0 0 2.5-2.5v-5a2.5 2.5 0 0 0-5 0v5A2.5 2.5 0 0 0 12 11zm4.5-2.5a4.5 4.5 0 0 1-9 0H6a6 6 0 0 0 5.2 5.9V17h1.6v-2.6A6 6 0 0 0 18 8.5zM4 18.5h16a1.5 1.5 0 0 1 0 3H4a1.5 1.5 0 0 1 0-3z',
  },
} satisfies Record<string, IconShape>;

export type IconName = keyof typeof icons;

const SVG_NS = 'http://www.w3.org/2000/svg';

/** An <svg class="ds-icon"> element for the icon, hidden from screen readers. */
export function createIcon(name: IconName): SVGSVGElement {
  const { viewBox, d } = icons[name];
  const svg = document.createElementNS(SVG_NS, 'svg');
  svg.setAttribute('class', 'ds-icon');
  svg.setAttribute('viewBox', viewBox);
  svg.setAttribute('aria-hidden', 'true');
  svg.setAttribute('focusable', 'false');
  const path = document.createElementNS(SVG_NS, 'path');
  path.setAttribute('d', d);
  svg.append(path);
  return svg;
}

/** The same icon as markup, for pages that build HTML as text. */
export function iconMarkup(name: IconName): string {
  const { viewBox, d } = icons[name];
  return `<svg class="ds-icon" viewBox="${viewBox}" aria-hidden="true" focusable="false"><path d="${d}"/></svg>`;
}
