/**
 * Builds the demo page from <template id="parts">: one story per <section data-part>.
 * Each story shows the example in light and dark, and the example's own markup as the
 * code to copy, so the shown code can never differ from what is drawn.
 */

export type Fill = (root: HTMLElement, section: HTMLElement) => void;

const ID_ATTRS = ['id', 'for', 'aria-controls', 'aria-labelledby', 'aria-describedby'];

/** The example's markup as it is in the template, without the demo's "X-" id prefix. */
export function codeOf(section: HTMLElement): string {
  const html = section.innerHTML.replace(/X-/g, '');
  const lines = html.split('\n');
  while (lines.length && !lines[0]!.trim()) lines.shift();
  while (lines.length && !lines[lines.length - 1]!.trim()) lines.pop();
  const indents = lines.filter((l) => l.trim()).map((l) => l.match(/^ */)![0].length);
  const cut = indents.length ? Math.min(...indents) : 0;
  return lines.map((l) => l.slice(cut)).join('\n');
}

/** The import line for the section's script parts, from data-js. */
export function importOf(section: HTMLElement): string {
  const names = (section.dataset.js ?? '').split(/\s+/).filter(Boolean);
  return names.length ? `import { ${names.join(', ')} } from '@nsheaps/design-system';` : '';
}

function el<K extends keyof HTMLElementTagNameMap>(
  tag: K,
  className: string,
  text?: string,
): HTMLElementTagNameMap[K] {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined) node.textContent = text;
  return node;
}

function preview(section: HTMLElement, theme: string): HTMLElement {
  const part = section.dataset.part!;
  const box = el('div', `demo-preview ds ${theme}`);
  box.setAttribute('role', 'group');
  box.setAttribute('aria-label', `${section.dataset.title}, ${theme}`);
  const prefix = `${part}-${theme}-`;
  const copy = section.cloneNode(true) as HTMLElement;
  copy.querySelectorAll('*').forEach((node) => {
    for (const attr of ID_ATTRS) {
      const val = node.getAttribute(attr);
      if (val) node.setAttribute(attr, val.replace(/X-/g, prefix));
    }
  });
  box.append(...Array.from(copy.childNodes));
  return box;
}

function codeBlock(label: string, text: string, onCopy: (text: string) => void): HTMLElement {
  const block = el('div', 'demo-code');
  const head = el('div', 'demo-code-head');
  head.append(el('span', 'demo-code-label', label));
  const copy = el('button', 'ds-btn ds-btn--ghost demo-copy', 'Copy');
  copy.type = 'button';
  copy.setAttribute('aria-label', `Copy ${label.toLowerCase()}`);
  copy.addEventListener('click', () => onCopy(text));
  head.append(copy);
  const pre = el('pre', 'demo-pre');
  pre.tabIndex = 0;
  pre.setAttribute('aria-label', label);
  pre.append(el('code', '', text));
  block.append(head, pre);
  return block;
}

export interface StoryOptions {
  fill: Fill;
  copy: (text: string, what: string) => void;
  link: (id: string) => string;
}

function story(section: HTMLElement, opts: StoryOptions): HTMLElement {
  const id = section.dataset.part!;
  const title = section.dataset.title!;
  const article = el('article', 'demo-story');
  article.id = id;
  article.setAttribute('aria-labelledby', `${id}-title`);

  const head = el('div', 'demo-story-head');
  const h2 = el('h2', 'demo-h2');
  h2.id = `${id}-title`;
  const anchor = el('a', 'demo-anchor', title);
  anchor.href = `#${id}`;
  h2.append(anchor);
  const share = el('button', 'ds-btn demo-share', 'Copy link');
  share.type = 'button';
  share.setAttribute('aria-label', `Copy link to ${title}`);
  share.addEventListener('click', () => opts.copy(opts.link(id), 'Link'));
  head.append(h2, share);
  article.append(head);
  if (section.dataset.note)
    article.append(el('p', 'ds-setting-desc demo-note', section.dataset.note));

  const previews = el('div', 'demo-previews');
  previews.append(preview(section, 'light'), preview(section, 'dark'));
  article.append(previews);

  if (section.dataset.code !== 'none') {
    article.append(codeBlock('HTML', codeOf(section), (t) => opts.copy(t, 'HTML')));
  }
  const js = importOf(section);
  if (js) article.append(codeBlock('Script', js, (t) => opts.copy(t, 'Script')));
  return article;
}

/** Fills the jump list and the stories. Returns the part ids in page order. */
export function buildStories(
  template: HTMLTemplateElement,
  nav: HTMLElement,
  main: HTMLElement,
  opts: StoryOptions,
): string[] {
  const sections = Array.from(template.content.querySelectorAll<HTMLElement>('section[data-part]'));
  const list = el('ul', 'demo-nav-list');
  for (const section of sections) {
    const item = el('li', '');
    const a = el('a', 'demo-nav-link', section.dataset.title);
    a.href = `#${section.dataset.part}`;
    item.append(a);
    list.append(item);
    main.append(story(section, opts));
  }
  nav.append(list);
  // Wire up the examples only once they are in the page: parts find their panels by id.
  sections.forEach((section) => {
    main
      .querySelectorAll<HTMLElement>(`#${section.dataset.part} .demo-preview`)
      .forEach((box) => opts.fill(box, section));
  });
  return sections.map((s) => s.dataset.part!);
}
