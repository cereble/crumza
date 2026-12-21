import assert from 'node:assert/strict';
import { describe, test } from 'node:test';
import { label, placement, toClipboard, track } from '../src/lib/dom.ts';
import { localeOf } from '../src/lib/motion/env.ts';

// Just enough of an element for the recorder: attributes, an inline style that writes its attribute as a browser
// does, a class list, and a place among a parent's children.
class FakeNode {
  parentNode: FakeNode | null = null;
  children: FakeNode[] = [];
  attributes = new Map<string, string>();
  readonly classList = {
    contains: (name: string): boolean => this.#classes().includes(name),
    toggle: (name: string, force?: boolean): boolean => {
      const on = force ?? !this.classList.contains(name);
      const rest = this.#classes().filter((one) => one !== name);
      this.attributes.set('class', (on ? [...rest, name] : rest).join(' '));
      return on;
    },
  };
  readonly #props = new Map<string, { value: string; priority: string }>();
  readonly style = {
    getPropertyValue: (name: string): string => this.#props.get(name)?.value ?? '',
    getPropertyPriority: (name: string): string => this.#props.get(name)?.priority ?? '',
    setProperty: (name: string, value: string, priority = ''): void => {
      this.#props.set(name, { value, priority });
      this.#writeStyle();
    },
    removeProperty: (name: string): void => {
      this.#props.delete(name);
      if (this.attributes.has('style')) this.#writeStyle();
    },
  };
  readonly localName = 'div';
  #classes = (): string[] => (this.attributes.get('class') ?? '').split(' ').filter(Boolean);
  #writeStyle(): void {
    this.attributes.set('style', [...this.#props].map(([name, { value }]) => `${name}: ${value};`).join(' '));
  }
  getAttribute = (name: string): string | null => this.attributes.get(name) ?? null;
  hasAttribute = (name: string): boolean => this.attributes.has(name);
  setAttribute = (name: string, value: string): void => void this.attributes.set(name, value);
  removeAttribute = (name: string): void => void this.attributes.delete(name);
  get nextSibling(): FakeNode | null {
    const siblings = this.parentNode?.children ?? [];
    return siblings[siblings.indexOf(this) + 1] ?? null;
  }
  get previousSibling(): FakeNode | null {
    const siblings = this.parentNode?.children ?? [];
    return siblings[siblings.indexOf(this) - 1] ?? null;
  }
  get firstChild(): FakeNode | null {
    return this.children[0] ?? null;
  }
  insertBefore(node: FakeNode, before: FakeNode | null): FakeNode {
    node.remove();
    const at = before ? this.children.indexOf(before) : -1;
    this.children.splice(at < 0 ? this.children.length : at, 0, node);
    node.parentNode = this;
    return node;
  }
  remove(): void {
    if (!this.parentNode) return;
    this.parentNode.children = this.parentNode.children.filter((child) => child !== this);
    this.parentNode = null;
  }
  /** Everything a dispose must put back, as one comparable value. */
  snapshot(): unknown {
    return {
      attributes: [...this.attributes].sort(),
      children: this.children.map((child) => child.snapshot()),
    };
  }
}
const el = (attributes: Record<string, string> = {}): FakeNode & Element => {
  const node = new FakeNode();
  for (const [name, value] of Object.entries(attributes)) node.attributes.set(name, value);
  return node as FakeNode & Element;
};

describe('label', () => {
  test("reads the part's data-label, fills {keys}, and warns once naming the attribute when it is missing", () => {
    const root = el({ class: 'cz-findbar wide', 'data-label-count': '{n} of {total}' });
    assert.equal(label(root, 'count', { n: 3, total: 9 }), '3 of 9');
    const warnings: string[] = [];
    const warn = console.warn;
    console.warn = (message: string) => warnings.push(message);
    try {
      assert.equal(label(root, 'empty'), '');
      assert.equal(label(root, 'empty'), '');
    } finally {
      console.warn = warn;
    }
    assert.equal(warnings.length, 1);
    assert.match(warnings[0] ?? '', /\.cz-findbar needs data-label-empty/);
  });

  test('fills only the keys it is given, never what every object inherits', () => {
    const root = el({ 'data-label-x': '{constructor} {toString} {n}' });
    assert.equal(label(root, 'x', { n: 1 }), '{constructor} {toString} 1');
  });
});

describe('track', () => {
  test('puts back every attribute, style, class and node, as they were before the first change', () => {
    const root = el({ class: 'cz-part', 'aria-expanded': 'true' });
    const child = el();
    root.insertBefore(child, null);
    const before = root.snapshot();

    const t = track();
    t.attr(root, 'aria-expanded', 'false');
    t.attr(root, 'aria-expanded', null);
    t.attr(root, 'role', 'grid');
    t.style(root, 'min-inline-size', '12px');
    t.style(child, '--cz-index', '2');
    t.toggle(root, 'cz-open', true);
    t.toggle(child, 'cz-active');
    t.made(root.insertBefore(el({ class: 'cz-glide' }), child) as unknown as ChildNode);
    t.place(child as unknown as ChildNode, null);
    assert.notDeepEqual(root.snapshot(), before);

    t();
    assert.deepEqual(root.snapshot(), before);
    // Once disposed it changes nothing, so a late frame leaves no state behind.
    t.attr(root, 'data-late', '');
    assert.deepEqual(root.snapshot(), before);
  });

  test('two recorders on one attribute, class or style end at the original, whichever is disposed first', () => {
    for (const order of ['first first', 'last first'] as const) {
      const root = el();
      root.style.setProperty('color', 'blue');
      const before = root.snapshot();
      const one = track();
      const two = track();
      one.attr(root, 'aria-expanded', 'false');
      two.attr(root, 'aria-expanded', 'true');
      one.toggle(root, 'cz-open', true);
      two.toggle(root, 'cz-open', true);
      one.style(root, 'min-inline-size', '10px');
      two.style(root, 'min-inline-size', '20px');
      if (order === 'first first') {
        one();
        // The one still recording keeps what it set.
        assert.equal(root.getAttribute('aria-expanded'), 'true', order);
        two();
      } else {
        two();
        // The one below gets back what it set.
        assert.equal(root.getAttribute('aria-expanded'), 'false', order);
        assert.equal(root.style.getPropertyValue('min-inline-size'), '10px', order);
        one();
      }
      assert.deepEqual(root.snapshot(), before, order);
    }
  });

  test('two recorders on different style properties leave no empty style attribute behind', () => {
    const root = el();
    const one = track();
    const two = track();
    one.style(root, 'color', 'red');
    two.style(root, 'opacity', '0.5');
    one();
    two();
    assert.equal(root.getAttribute('style'), null);
  });

  test('sets a style with its priority, and puts back the one it found', () => {
    const root = el();
    root.style.setProperty('color', 'blue', 'important');
    const t = track();
    t.style(root, 'color', 'red', 'important');
    assert.equal(root.style.getPropertyValue('color'), 'red');
    assert.equal(root.style.getPropertyPriority('color'), 'important');
    t.style(root, 'color', 'green');
    assert.equal(root.style.getPropertyPriority('color'), '');
    t();
    assert.equal(root.style.getPropertyValue('color'), 'blue');
    assert.equal(root.style.getPropertyPriority('color'), 'important');
  });

  test('a node it moved goes back beside a neighbour still there, else at the start', () => {
    const ids = (parent: FakeNode): string => parent.children.map((child) => child.getAttribute('id')).join(' ');
    const make = (): [FakeNode & Element, (FakeNode & Element)[]] => {
      const parent = el();
      const children = ['x1', 'x2', 'x3'].map((id) => el({ id }));
      for (const child of children) parent.insertBefore(child, null);
      return [parent, children];
    };
    // Its next sibling left: it goes back after the one before it.
    let [parent, [x1, x2, x3]] = make();
    let t = track();
    t.place(x2 as unknown as ChildNode, null);
    x3?.remove();
    parent.insertBefore(el({ id: 'x4' }), null);
    t();
    assert.equal(ids(parent), 'x1 x2 x4');
    // The first one, whose next sibling left: it goes back first.
    [parent, [x1, x2, x3]] = make();
    t = track();
    t.place(x1 as unknown as ChildNode, null);
    x2?.remove();
    t();
    assert.equal(ids(parent), 'x1 x3');
    // Both neighbours left: at the start.
    [parent, [x1, x2, x3]] = make();
    t = track();
    t.place(x2 as unknown as ChildNode, null);
    x1?.remove();
    x3?.remove();
    parent.insertBefore(el({ id: 'x4' }), null);
    t();
    assert.equal(ids(parent), 'x2 x4');
  });

  test('a recorder below that writes again keeps what it wrote last once the one above it lets go', () => {
    const root = el({ 'aria-expanded': 'start' });
    root.style.setProperty('color', 'blue');
    const below = track();
    const above = track();
    below.attr(root, 'aria-expanded', '1');
    below.style(root, 'min-inline-size', '10px');
    below.toggle(root, 'cz-open', true);
    above.attr(root, 'aria-expanded', '2');
    above.style(root, 'min-inline-size', '20px');
    above.toggle(root, 'cz-open', false);
    below.attr(root, 'aria-expanded', '3');
    below.style(root, 'min-inline-size', '30px');
    below.toggle(root, 'cz-open', true);
    above();
    assert.equal(root.getAttribute('aria-expanded'), '3');
    assert.equal(root.style.getPropertyValue('min-inline-size'), '30px');
    assert.equal(root.classList.contains('cz-open'), true);
    below();
    assert.equal(root.getAttribute('aria-expanded'), 'start');
    assert.equal(root.style.getPropertyValue('min-inline-size'), '');
    assert.equal(root.classList.contains('cz-open'), false);
  });

  test('aborting its signal disposes it, so a behaviour that returns controller.abort() needs nothing else', () => {
    const root = el();
    const controller = new AbortController();
    const t = track(controller.signal);
    t.attr(root, 'tabindex', '0');
    controller.abort();
    assert.equal(root.getAttribute('tabindex'), null);
  });
});

describe('toClipboard', () => {
  test('where the clipboard is refused, copies text with Windows line ends through a field and says it did', async () => {
    // A page on plain http: no clipboard, so the text goes through a hidden field, which keeps one line break for
    // each CRLF as a browser's does.
    class Field {
      #value = '';
      readOnly = false;
      className = '';
      selectionStart = 0;
      selectionEnd = 0;
      get value(): string {
        return this.#value;
      }
      set value(text: string) {
        this.#value = text.replace(/\r\n?/g, '\n');
      }
      focus(): void {
        page.activeElement = this;
      }
      select(): void {
        this.selectionStart = 0;
        this.selectionEnd = this.#value.length;
      }
      remove(): void {}
    }
    const copied: string[] = [];
    const page = {
      activeElement: null as unknown,
      body: { append: () => {} },
      createElement: () => new Field(),
      execCommand: () => {
        copied.push((page.activeElement as Field).value);
        return true;
      },
      querySelectorAll: () => [],
    };
    const saved = Object.getOwnPropertyDescriptors(globalThis);
    Object.assign(globalThis, { document: page, HTMLElement: class {}, SVGElement: class {} });
    Object.defineProperty(globalThis, 'navigator', { value: {}, configurable: true });
    try {
      assert.equal(await toClipboard('one\r\ntwo'), true);
      assert.deepEqual(copied, ['one\ntwo']);
    } finally {
      for (const name of ['document', 'HTMLElement', 'SVGElement', 'navigator'] as const) {
        const before = saved[name];
        if (before) Object.defineProperty(globalThis, name, before);
        else Reflect.deleteProperty(globalThis, name);
      }
    }
  });
});

describe('localeOf', () => {
  test('is the nearest lang when Intl knows it, and nothing for a missing or mistyped one', () => {
    const inside = (lang: string | null): Element =>
      ({ closest: () => (lang === null ? null : { getAttribute: () => lang }) }) as unknown as Element;
    assert.equal(localeOf(inside('de-de')), 'de-DE');
    assert.equal(localeOf(inside(' fr ')), 'fr');
    assert.equal(localeOf(inside(null)), undefined);
    assert.equal(localeOf(inside('')), undefined);
    // A page that writes en_US, a common slip, must not make Intl throw inside a component.
    assert.equal(localeOf(inside('en_US')), undefined);
    assert.equal(localeOf(inside('not a language')), undefined);
  });
});

describe('placement', () => {
  const view = { width: 800, height: 600 };
  const box = (top: number, left: number, width = 100, height = 24) => ({
    top,
    left,
    right: left + width,
    bottom: top + height,
  });

  test('goes below its anchor where it fits, at the inline start', () => {
    assert.deepEqual(placement(box(100, 50), 200, 150, view), { top: 128, left: 50, above: false });
    assert.deepEqual(placement(box(100, 50), 200, 150, view, { rtl: true }), { top: 128, left: 8, above: false });
  });

  test('flips above where there is no room below', () => {
    assert.deepEqual(placement(box(500, 50), 200, 150, view), { top: 346, left: 50, above: true });
  });

  test('stays inside the viewport when neither side fits, on the roomier side', () => {
    const near = placement(box(400, 700), 200, 500, view);
    assert.equal(near.above, true);
    assert.equal(near.top, 8);
    assert.equal(near.left, 592);
    const low = placement(box(100, 0), 200, 560, view);
    assert.equal(low.above, false);
    assert.equal(low.top, 32);
  });

  test('goes above its anchor when asked to, where it fits', () => {
    assert.deepEqual(placement(box(300, 50), 200, 150, view, { side: 'above' }), { top: 146, left: 50, above: true });
  });

  test('asked for above, flips below where there is no room above', () => {
    assert.deepEqual(placement(box(100, 50), 200, 150, view, { side: 'above' }), { top: 128, left: 50, above: false });
  });

  test('asked for above, takes the roomier side when neither fits, and stays inside the viewport', () => {
    const high = placement(box(100, 0), 200, 560, view, { side: 'above' });
    assert.equal(high.above, false);
    assert.equal(high.top, 32);
    const low = placement(box(400, 0), 200, 500, view, { side: 'above' });
    assert.equal(low.above, true);
    assert.equal(low.top, 8);
  });

  test("lines up with the anchor's start, centre or end", () => {
    const anchor = box(100, 300);
    assert.equal(placement(anchor, 200, 150, view, { align: 'start' }).left, 300);
    assert.equal(placement(anchor, 200, 150, view, { align: 'center' }).left, 250);
    assert.equal(placement(anchor, 200, 150, view, { align: 'end' }).left, 200);
  });

  test('right to left, start and end swap sides and the centre stays', () => {
    const anchor = box(100, 300);
    assert.equal(placement(anchor, 200, 150, view, { align: 'start', rtl: true }).left, 200);
    assert.equal(placement(anchor, 200, 150, view, { align: 'center', rtl: true }).left, 250);
    assert.equal(placement(anchor, 200, 150, view, { align: 'end', rtl: true }).left, 300);
  });

  test('a side and an alignment together: above, its end on the anchor end', () => {
    const anchor = box(300, 300);
    const { top, left, above } = placement(anchor, 200, 150, view, { side: 'above', align: 'end' });
    assert.equal(above, true);
    assert.equal(top + 150, anchor.top - 4);
    assert.equal(left + 200, anchor.right);
  });

  test('an aligned box that would cross an edge is held inside the viewport', () => {
    assert.equal(placement(box(100, 20), 200, 150, view, { align: 'end' }).left, 8);
    assert.equal(placement(box(100, 700), 200, 150, view, { align: 'center' }).left, 592);
    assert.equal(placement(box(100, 700), 200, 150, view, { align: 'start', rtl: true }).left, 592);
    assert.equal(placement(box(100, 20), 200, 150, view, { align: 'end', rtl: true }).left, 20);
  });
});
