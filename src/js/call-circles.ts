/**
 * The circles in the call bar's pill (components.css "Call bar"): how large they are, in how many rows they
 * stand, and how they come and go. Built and tested in nsheaps/agent-workspace, plugins/agent-comms/page.
 *
 *   const to = fitCircles(people.length, roomForCircles(pill), isPhone);
 *   arrangeCircles(pill, seats, to);   // at most to.places, the user last
 *
 * Call it again when somebody comes or goes and when the window's width changes.
 */

/** In pixels, as drawn. Up to ROW_SMALLEST all are in one row, then in rows down to SMALLEST. */
const [ROW_SMALLEST, SMALLEST, ROWS] = [32, 24, 4];

export interface Fitting {
  size: number;
  gap: number;
  /** Circles in a row, and rows. */
  across: number;
  rows: number;
  /** So many places in all. Fewer than people: the last but one is the number of those left out. */
  places: number;
}

/** How large the circles of so many people are in so much room, and in how many rows they stand: first
 *  they get smaller, then they go on in further rows, and only then some are left out. */
export function fitCircles(count: number, room: number, isPhone: boolean): Fitting {
  const [biggest, wide] = isPhone ? [48, 8] : [56, 18];
  const inOneRow = (gap: number) =>
    Math.min(biggest, Math.floor((room - (count - 1) * gap) / count));
  let gap = wide;
  let size = inOneRow(gap);
  if (size < biggest) size = inOneRow((gap = 6));
  if (size >= ROW_SMALLEST) return { size, gap, across: count, rows: 1, places: count };
  gap = 5;
  const fit = (one: number) => Math.max(1, Math.floor((room + gap) / (one + gap)));
  size = SMALLEST;
  // As few rows as possible, and then the largest circles for them.
  for (let rows = 2; rows <= ROWS; rows++) {
    let one = ROW_SMALLEST;
    while (one > SMALLEST && fit(one) * rows < count) one--;
    if (fit(one) * rows < count) continue;
    size = one;
    break;
  }
  const most = fit(size);
  const places = Math.min(count, most * ROWS);
  const rows = Math.ceil(places / most);
  return { size, gap, across: Math.ceil(places / rows), rows, places };
}

/** The width that is left for the circles, beside the buttons that are there now. */
export function roomForCircles(list: HTMLElement): number {
  const bar = list.parentElement!;
  const stand = bar.parentElement!;
  const of = (element: Element, what: 'columnGap' | 'paddingLeft') =>
    parseFloat(getComputedStyle(element)[what]) || 0;
  const others = [...bar.children].filter(
    (one) => one !== list && (one as HTMLElement).offsetWidth > 0,
  ) as HTMLElement[];
  const taken = others.reduce((sum, one) => sum + one.offsetWidth, 0);
  const gaps = others.length * of(bar, 'columnGap');
  const ends = 2 * (of(stand, 'paddingLeft') + of(bar, 'paddingLeft') + of(list, 'paddingLeft'));
  return stand.clientWidth - taken - gaps - ends - 4; // Both have a line of 1 px at each side.
}

/** Gives the pill its size, or with nothing takes it away again. */
export function sizePill(list: HTMLElement, to?: Fitting): void {
  const stand = list.closest<HTMLElement>('.ds-callbar-stand')!;
  list.classList.toggle('ds-pill--rows', !!to && to.rows > 1);
  list.classList.toggle('ds-pill--tight', !!to && to.size < 40);
  const set = (element: HTMLElement, name: string, value?: number) =>
    value === undefined
      ? element.style.removeProperty(name)
      : element.style.setProperty(name, `${value}px`);
  set(list, '--ds-presence-size', to?.size);
  set(list, '--ds-pill-gap', to?.gap);
  if (!to) {
    set(list, 'width');
    return void set(stand, '--ds-pill-rise');
  }
  const { size, gap, across, rows } = to;
  const pad = parseFloat(getComputedStyle(list).paddingLeft) || 0;
  set(list, 'width', across * size + (across - 1) * gap + 2 * pad + 2);
  // What stands out of the bar pushes the chat up instead of covering it.
  const height = rows * size + (rows - 1) * gap + 2 * ROWS_PAD + 2;
  const usual = parseFloat(getComputedStyle(list).minHeight) || 0;
  set(stand, '--ds-pill-rise', rows > 1 ? Math.max(0, (height - usual) / 2) : 0);
}
/** Above and below several rows, as in components.css. */
const ROWS_PAD = 9;

/** The elements of the list, in this order. One that stays where it is keeps the focus. */
function putInOrder(list: HTMLElement, wanted: HTMLElement[]): void {
  for (const one of [...list.children]) if (!wanted.includes(one as HTMLElement)) one.remove();
  for (const [n, one] of wanted.entries())
    if (list.children[n] !== one) list.insertBefore(one, list.children[n] ?? null);
}

const MOVE = { duration: 320, easing: 'cubic-bezier(0.3, 0, 0.2, 1)', id: 'seat' };
const GONE = { opacity: 0, transform: 'scale(0.2)' };

/** The circle, the first thing in each seat. */
const circleOf = (seat: Element) => seat.firstElementChild as HTMLElement;

/** What is left of somebody who has gone: only a picture of the circle, outside the pill. */
function shrinkAway(list: HTMLElement, seat: HTMLElement, from: DOMRect): void {
  const stand = list.closest('.ds-callbar-stand')!;
  const ghost = document.createElement('div');
  ghost.className = seat.className;
  for (const name of ['data-person', 'data-mark'])
    if (seat.hasAttribute(name)) ghost.setAttribute(name, seat.getAttribute(name)!);
  ghost.setAttribute('data-going', '');
  ghost.style.cssText = seat.style.cssText;
  ghost.style.setProperty('--ds-presence-size', `${from.width}px`);
  ghost.inert = true;
  ghost.ariaHidden = 'true';
  const circle = circleOf(seat).cloneNode(true) as HTMLElement;
  circle.removeAttribute('id');
  ghost.append(circle);
  stand.append(ghost);
  const at = ghost.getBoundingClientRect();
  ghost.style.translate = `${from.x - at.x}px ${from.y - at.y}px`;
  const remove = () => ghost.remove();
  circle.animate([{ opacity: 1, transform: 'none' }, GONE], MOVE).finished.then(remove, remove);
}

/** Puts these into the pill. It grows or shrinks to its new width, whoever comes grows in, whoever goes
 *  shrinks away, and the others glide to their new places. */
export function arrangeCircles(list: HTMLElement, wanted: HTMLElement[], to: Fitting): void {
  const seats = [...list.children] as HTMLElement[];
  const isSame = seats.length === wanted.length && wanted.every((one) => seats.includes(one));
  // Hidden, a page may not end its animations, and those who have left would pile up.
  const isSeen = !document.hidden && list.checkVisibility();
  const moves = isSeen && !isSame && !matchMedia('(prefers-reduced-motion)').matches;
  if (!moves) {
    putInOrder(list, wanted);
    return sizePill(list, to);
  }
  const before = new Map(seats.map((one) => [one, circleOf(one).getBoundingClientRect()]));
  const [width, hadRows] = [list.offsetWidth, list.classList.contains('ds-pill--rows')];
  // One that is still going on would pass its place and width off as the new ones.
  for (const one of [list, ...seats.map(circleOf)])
    for (const old of one.getAnimations()) if (old.id === MOVE.id) old.cancel();
  putInOrder(list, wanted);
  sizePill(list, to);
  for (const one of wanted) {
    const [from, at] = [before.get(one), circleOf(one).getBoundingClientRect()];
    if (!from) circleOf(one).animate([GONE, { opacity: 1, transform: 'none' }], MOVE);
    else if (
      Math.abs(from.x - at.x) + Math.abs(from.y - at.y) + Math.abs(from.width - at.width) >
      1
    )
      circleOf(one).animate(
        [
          {
            transformOrigin: '0 0',
            transform: `translate(${from.x - at.x}px, ${from.y - at.y}px) scale(${from.width / at.width})`,
          },
          { transformOrigin: '0 0', transform: 'none' },
        ],
        MOVE,
      );
  }
  for (const [one, from] of before) if (!wanted.includes(one)) shrinkAway(list, one, from);
  // Last, so that the places above are the final ones. With several rows another width in between would
  // break them differently.
  // The circles are wider than the pill while it grows: what sticks out at its sides is cut off, or it
  // would lie over the buttons there, and a press on "Hang up" would open somebody's window. Above and
  // below, the words and bubbles stay.
  const clipPath = 'inset(-20rem 0)';
  // With several rows the width isn't animated, but the circles still come from where they were.
  const [from, at] = [width, list.offsetWidth].map((one) => ({ clipPath, width: `${one}px` }));
  list.animate(!hadRows && to.rows === 1 ? [from!, at!] : [{ clipPath }, { clipPath }], MOVE);
}
