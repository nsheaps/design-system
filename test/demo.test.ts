import { readdirSync, readFileSync } from 'node:fs';
import { afterEach, describe, expect, it } from 'vitest';
import { buildStories, codeOf } from '../demo/stories';

const page = readFileSync('demo/index.html', 'utf8');
const doc = new DOMParser().parseFromString(page, 'text/html');
const template = doc.getElementById('parts') as HTMLTemplateElement;
const sections = Array.from(template.content.querySelectorAll<HTMLElement>('section[data-part]'));
const examples = sections.map((s) => s.innerHTML).join('\n');
const scripts = readdirSync('src/js')
  .filter((f) => f.endsWith('.ts'))
  .map((f) => readFileSync(`src/js/${f}`, 'utf8'))
  .join('\n');

/** Names src/js/index.ts exports as values (types left out). */
function runtimeExports(): string[] {
  const index = readFileSync('src/js/index.ts', 'utf8');
  return Array.from(index.matchAll(/export\s*\{([^}]*)\}/g)).flatMap((m) =>
    m[1]!
      .split(',')
      .map((n) => n.trim())
      .filter((n) => n && !n.startsWith('type ')),
  );
}

afterEach(() => {
  document.body.innerHTML = '';
});

describe('demo page covers every part', () => {
  it('every .ds- class in components.css has an example, or is made by a script part', () => {
    const css = readFileSync('src/components.css', 'utf8');
    const classes = new Set(Array.from(css.matchAll(/\.(ds-[\w-]+)/g), (m) => m[1]!));
    const missing = [...classes].filter(
      (c) => !new RegExp(`\\b${c}\\b`).test(examples) && !scripts.includes(`'${c}'`),
    );
    expect(missing).toEqual([]);
  });

  it('every script export is named by an example, and every name there exists', () => {
    const exported = runtimeExports();
    const named = sections.flatMap((s) => (s.dataset.js ?? '').split(/\s+/).filter(Boolean));
    expect(exported.filter((n) => !named.includes(n))).toEqual([]);
    expect(named.filter((n) => !exported.includes(n))).toEqual([]);
  });

  it('each part has a unique id and a title', () => {
    const ids = sections.map((s) => s.dataset.part);
    expect(new Set(ids).size).toBe(ids.length);
    for (const s of sections) {
      expect(s.dataset.part).toMatch(/^[a-z][a-z-]*$/);
      expect(s.dataset.title).toBeTruthy();
    }
  });

  it('the page has no inline styles (the site may run with style-src self)', () => {
    expect(page).not.toMatch(/\sstyle=/);
  });
});

describe('stories', () => {
  it('shows each part in light and dark, with its own markup as the code', () => {
    const nav = document.createElement('nav');
    const main = document.createElement('main');
    document.body.append(nav, main);
    const filled: HTMLElement[] = [];
    const ids = buildStories(template, nav, main, {
      // The real fill finds panels by id, so each example must be in the page by then.
      fill: (box) => {
        expect(document.contains(box)).toBe(true);
        filled.push(box);
      },
      copy: () => {},
      link: (id) => `#${id}`,
    });
    expect(ids).toEqual(sections.map((s) => s.dataset.part));
    expect(nav.querySelectorAll('a')).toHaveLength(sections.length);
    expect(filled).toHaveLength(sections.length * 2);
    for (const section of sections) {
      const story = main.querySelector<HTMLElement>(`#${section.dataset.part}`)!;
      expect(story.querySelector('.demo-preview.light')).not.toBeNull();
      expect(story.querySelector('.demo-preview.dark')).not.toBeNull();
      const code = story.querySelector('.demo-pre code')?.textContent;
      if (section.dataset.code === 'none') expect(code ?? '').not.toContain('<');
      else expect(code).toBe(codeOf(section));
    }
  });

  it('ids in the two copies differ and still point at each other', () => {
    const main = document.createElement('main');
    document.body.append(main);
    buildStories(template, document.createElement('nav'), main, {
      fill: () => {},
      copy: () => {},
      link: (id) => id,
    });
    const ids = Array.from(main.querySelectorAll('[id]'), (e) => e.id);
    expect(new Set(ids).size).toBe(ids.length);
    for (const e of main.querySelectorAll('[aria-labelledby], [aria-controls]')) {
      for (const attr of ['aria-labelledby', 'aria-controls']) {
        for (const ref of (e.getAttribute(attr) ?? '').split(/\s+/).filter(Boolean)) {
          expect(document.getElementById(ref), `${attr}=${ref}`).not.toBeNull();
        }
      }
    }
  });

  it('the shown code has no demo id prefix and starts at the left edge', () => {
    const buttons = sections.find((s) => s.dataset.part === 'switch')!;
    const code = codeOf(buttons);
    expect(code).not.toContain('X-');
    expect(code.startsWith('<')).toBe(true);
  });
});
