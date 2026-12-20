import assert from 'node:assert/strict';
import { describe, test } from 'node:test';
import { label, placement, track } from '../src/lib/dom.ts';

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

  test('aborting its signal disposes it, so a behaviour that returns controller.abort() needs nothing else', () => {
    const root = el();
    const controller = new AbortController();
    const t = track(controller.signal);
    t.attr(root, 'tabindex', '0');
    controller.abort();
    assert.equal(root.getAttribute('tabindex'), null);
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
});
