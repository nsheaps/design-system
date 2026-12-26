/**
 * Preview of a task when the pointer rests on a task link, or the link has the focus.
 * New (not in Cept), for the call page (agent-workspace wishes 234 and 240).
 *
 * Follows WCAG 1.4.13: it appears on hover and on focus, stays while the pointer is on the
 * link or on the preview itself, and Escape closes it. The preview is extra: the link
 * itself opens the task. The card is one element, reused, with role="tooltip"; the link
 * gets aria-describedby while it shows.
 *
 * Markup: task links are a.ds-task-link[data-task] inside the container.
 */
export interface TaskPreviewOptions {
  /** Fill the card for this task id; return false to show nothing. */
  render: (task: string, card: HTMLElement) => boolean | void;
  /** Wait before showing on hover, ms. Default 300. Focus shows at once. */
  delay?: number;
}

export interface TaskPreviewHandle {
  hide(): void;
  destroy(): void;
}

let cardCount = 0;

export function bindTaskPreviews(
  container: HTMLElement,
  options: TaskPreviewOptions,
): TaskPreviewHandle {
  const card = document.createElement('div');
  card.className = 'ds-task-preview';
  card.id = `ds-task-preview-${++cardCount}`;
  card.setAttribute('role', 'tooltip');
  card.hidden = true;
  document.body.append(card);
  let current: HTMLElement | null = null;
  let timer = 0;

  const linkOf = (e: Event): HTMLElement | null =>
    e.target instanceof Element ? e.target.closest<HTMLElement>('a.ds-task-link[data-task]') : null;

  function place(link: HTMLElement): void {
    const r = link.getBoundingClientRect();
    card.style.setProperty('--ds-preview-top', `${r.bottom + window.scrollY + 6}px`);
    card.style.setProperty('--ds-preview-left', `${r.left + window.scrollX}px`);
  }

  function show(link: HTMLElement): void {
    window.clearTimeout(timer);
    card.replaceChildren();
    if (options.render(link.dataset.task ?? '', card) === false) return hide();
    if (current && current !== link) current.removeAttribute('aria-describedby');
    current = link;
    link.setAttribute('aria-describedby', card.id);
    place(link);
    card.hidden = false;
  }

  function hide(): void {
    window.clearTimeout(timer);
    card.hidden = true;
    current?.removeAttribute('aria-describedby');
    current = null;
  }

  const later = (fn: () => void, ms: number): void => {
    window.clearTimeout(timer);
    timer = window.setTimeout(fn, ms);
  };

  const onOver = (e: Event): void => {
    const link = linkOf(e);
    if (link) later(() => show(link), options.delay ?? 300);
  };
  const onOut = (e: MouseEvent): void => {
    if (!linkOf(e)) return;
    // Leaving towards the card keeps it (hoverable).
    if (e.relatedTarget instanceof Node && card.contains(e.relatedTarget)) return;
    later(hide, 150);
  };
  const onFocus = (e: Event): void => {
    const link = linkOf(e);
    if (link) show(link);
  };
  const onBlur = (e: Event): void => {
    if (linkOf(e)) hide();
  };
  const onKey = (e: KeyboardEvent): void => {
    if (e.key === 'Escape' && !card.hidden) hide();
  };
  const onCardEnter = (): void => window.clearTimeout(timer);
  const onCardLeave = (): void => later(hide, 150);

  container.addEventListener('mouseover', onOver);
  container.addEventListener('mouseout', onOut);
  container.addEventListener('focusin', onFocus);
  container.addEventListener('focusout', onBlur);
  document.addEventListener('keydown', onKey);
  card.addEventListener('mouseenter', onCardEnter);
  card.addEventListener('mouseleave', onCardLeave);

  return {
    hide,
    destroy: () => {
      hide();
      container.removeEventListener('mouseover', onOver);
      container.removeEventListener('mouseout', onOut);
      container.removeEventListener('focusin', onFocus);
      container.removeEventListener('focusout', onBlur);
      document.removeEventListener('keydown', onKey);
      card.remove();
    },
  };
}
