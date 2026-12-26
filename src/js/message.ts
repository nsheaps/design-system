/**
 * Chat messages of the call page: behaviour for the parts that open and close.
 * New (not in Cept). Design and reasons: docs/design/chat-message.md.
 *
 * Any button inside the chat with data-ds-toggle and aria-controls opens and closes the
 * element it names: "Words said" on a reply, and the thin "1 reply not said" line.
 * The focus stays on the button; aria-expanded tells a screen reader the state.
 */
export interface MessagesHandle {
  destroy(): void;
}

function toggle(button: HTMLElement): void {
  const target = document.getElementById(button.getAttribute('aria-controls') ?? '');
  if (!target) return;
  const open = target.hidden; // from the target, so buttons added later stay right
  button.setAttribute('aria-expanded', String(open));
  target.hidden = !open;
}

/** Wire up every [data-ds-toggle] button inside the chat, now and later (delegated). */
export function bindMessages(chat: HTMLElement): MessagesHandle {
  chat.querySelectorAll<HTMLElement>('[data-ds-toggle]').forEach((b) => {
    const target = document.getElementById(b.getAttribute('aria-controls') ?? '');
    if (!b.hasAttribute('aria-expanded')) b.setAttribute('aria-expanded', String(!target?.hidden));
  });
  const onClick = (e: MouseEvent): void => {
    const button = (e.target as HTMLElement).closest<HTMLElement>('[data-ds-toggle]');
    if (button && chat.contains(button)) toggle(button);
  };
  chat.addEventListener('click', onClick);
  return { destroy: () => chat.removeEventListener('click', onClick) };
}

/**
 * Frame a message for about 5 seconds, e.g. after a link led to it (agent-workspace #148).
 * The frame is CSS (.ds-msg[data-jumped]); this only sets and clears the attribute.
 */
export function highlightMessage(message: HTMLElement, ms = 5000): void {
  message.setAttribute('data-jumped', '');
  window.setTimeout(() => message.removeAttribute('data-jumped'), ms);
}
