import assert from 'node:assert/strict';
import { describe, test } from 'node:test';
import { type BrandInput, brandStyle, defineBrand } from '../src/lib/brand/brand.ts';
import {
  hexToLinear,
  type Linear,
  linearToHex,
  linearToOklch,
  mixOklab,
  oklchToLinear,
} from '../src/lib/brand/color.ts';
import { brandFormulas } from '../src/lib/brand/css.ts';
import { COLOR_NAMES, DEFAULT_INPUTS, type Mode } from '../src/lib/brand/recipe.ts';

/*
 * The recipe runs twice, as CSS (css.ts) and as numbers (brand.ts). The browser tests compare the two in Chromium for
 * a few brands; this runs the generated CSS itself, with a small evaluator for exactly the functions the recipe
 * writes (var, light-dark, color-mix in oklab, relative oklch, srgb-linear and xyz-d65 colours, calc, min, max,
 * clamp), so the two kits cannot drift apart for any brand, the hard ones included, without a browser.
 */

type Node =
  | { readonly kind: 'number'; readonly value: number; readonly percent: boolean }
  | { readonly kind: 'word'; readonly value: string }
  | { readonly kind: 'hash'; readonly value: string }
  | { readonly kind: 'operator'; readonly value: string }
  | { readonly kind: 'call'; readonly name: string; readonly args: Node[][] };

function parse(text: string): Node[] {
  let at = 0;
  const space = (): void => {
    while (/\s/.test(text[at] ?? '')) at++;
  };
  const sequence = (): Node[][] => {
    const args: Node[][] = [[]];
    for (;;) {
      space();
      const char = text[at];
      if (char === undefined || char === ')') return args;
      if (char === ',') {
        at++;
        args.push([]);
        continue;
      }
      args.at(-1)?.push(component());
    }
  };
  const component = (): Node => {
    const rest = text.slice(at);
    const number = /^-?(?:\d+\.?\d*|\.\d+)(?:e-?\d+)?(%?)/.exec(rest);
    if (number && !/^-[a-z-]/i.test(rest)) {
      at += number[0].length;
      return { kind: 'number', value: Number.parseFloat(number[0]), percent: number[1] === '%' };
    }
    const hash = /^#[0-9a-f]{6}/i.exec(rest);
    if (hash) {
      at += hash[0].length;
      return { kind: 'hash', value: hash[0] };
    }
    const word = /^-?-?[a-z_][\w-]*/i.exec(rest);
    if (word || rest[0] === '(') {
      const name = word?.[0] ?? '';
      at += name.length;
      if (text[at] !== '(') return { kind: 'word', value: name };
      at++;
      const args = sequence();
      assert.equal(text[at], ')', `unclosed ${name}( in ${text}`);
      at++;
      return { kind: 'call', name, args };
    }
    if ('+-*/'.includes(rest[0] ?? '')) {
      at++;
      return { kind: 'operator', value: rest[0] ?? '' };
    }
    throw new Error(`cannot read "${rest.slice(0, 20)}"`);
  };
  const [only] = sequence();
  assert.equal(at, text.length, `unread text in ${text}`);
  return only ?? [];
}

/** A var() reference that cannot be filled: CSS treats its property as unset, so a fallback takes over. */
class Invalid extends Error {}

const SRGB_TO_XYZ = [
  [0.41239079926595934, 0.357584339383878, 0.1804807884018343],
  [0.21263900587151027, 0.715168678767756, 0.07219231536073371],
  [0.01933081871559182, 0.11919477979462598, 0.9505321522496606],
] as const;
const XYZ_TO_SRGB = [
  [3.2409699419045226, -1.537383177570094, -0.4986107602930034],
  [-0.9692436362808796, 1.8759675015077202, 0.04155505740717559],
  [0.05563007969699366, -0.20397695888897652, 1.0569715142428786],
] as const;
const times = (m: typeof SRGB_TO_XYZ | typeof XYZ_TO_SRGB, [a, b, c]: Linear): Linear => [
  m[0][0] * a + m[0][1] * b + m[0][2] * c,
  m[1][0] * a + m[1][1] * b + m[1][2] * c,
  m[2][0] * a + m[2][1] * b + m[2][2] * c,
];

/** The custom properties a brand sets, resolved as the browser resolves them on the root. */
function stylesheet(input: BrandInput): (name: string, mode: Mode) => Linear {
  const properties = new Map<string, Node[]>();
  for (const [name, value] of Object.entries(DEFAULT_INPUTS)) properties.set(`--cz-brand-${name}`, parse(value));
  for (const [name, value] of Object.entries(brandStyle(input))) properties.set(name, parse(value));
  for (const line of brandFormulas(':root').split('\n')) {
    const declaration = /^\s*(--[\w-]+): (.*);$/.exec(line);
    if (declaration?.[1] && declaration[2]) properties.set(declaration[1], parse(declaration[2]));
  }
  const cache = new Map<string, Linear | Invalid>();
  const property = (name: string, mode: Mode): Linear => {
    const key = `${name} ${mode}`;
    if (!cache.has(key)) {
      const value = properties.get(name);
      try {
        if (!value) throw new Invalid(name);
        cache.set(key, colour(value, mode));
      } catch (error) {
        if (!(error instanceof Invalid)) throw error;
        cache.set(key, error);
      }
    }
    const result = cache.get(key);
    if (!result || result instanceof Invalid) throw new Invalid(name);
    return result;
  };
  const colour = (nodes: readonly Node[], mode: Mode): Linear => {
    const [node] = nodes;
    assert.equal(nodes.length, 1, 'one colour');
    if (node?.kind === 'hash') return hexToLinear(node.value);
    assert.equal(node?.kind, 'call', 'a colour function');
    if (node?.kind !== 'call') throw new Error('unreachable');
    const { name, args } = node;
    if (name === 'var') {
      const [[reference] = [], fallback] = args;
      try {
        return property(reference?.kind === 'word' ? reference.value : '', mode);
      } catch (error) {
        if (!(error instanceof Invalid) || !fallback) throw error;
        return colour(fallback, mode);
      }
    }
    if (name === 'light-dark') {
      // Both sides are substituted whatever the mode, so an invalid one invalidates the whole value, as in CSS.
      const light = colour(args[0] ?? [], 'light');
      const dark = colour(args[1] ?? [], 'dark');
      return mode === 'light' ? light : dark;
    }
    if (name === 'color-mix') {
      const [space = [], a = [], [b, weight] = []] = args;
      assert.deepEqual(
        space.map((n) => (n.kind === 'word' ? n.value : '')),
        ['in', 'oklab'],
      );
      assert.ok(b && weight?.kind === 'number' && weight.percent);
      return mixOklab(colour(a, mode), colour([b], mode), weight.value / 100);
    }
    const [parts = []] = args;
    const [from, origin, ...channels] = parts;
    assert.ok(from?.kind === 'word' && from.value === 'from' && origin, `${name}(from ...)`);
    const base = colour([origin], mode);
    if (name === 'oklch') {
      const { l, c, h } = linearToOklch(base);
      const [nl, nc, nh] = channels.map((channel) => math([channel], { l, c, h }));
      return oklchToLinear({ l: nl ?? 0, c: nc ?? 0, h: nh ?? 0 });
    }
    assert.equal(name, 'color');
    const [space, ...rest] = channels;
    if (space?.kind === 'word' && space.value === 'srgb-linear') {
      const [r, g, b] = base;
      const [nr = 0, ng = 0, nb = 0] = rest.map((channel) => math([channel], { r, g, b }));
      return [nr, ng, nb];
    }
    assert.ok(space?.kind === 'word' && space.value === 'xyz-d65', 'xyz-d65');
    const [x, y, z] = times(SRGB_TO_XYZ, base);
    const [nx = 0, ny = 0, nz = 0] = rest.map((channel) => math([channel], { x, y, z }));
    return times(XYZ_TO_SRGB, [nx, ny, nz]);
  };
  // calc(), min(), max() and clamp() over channel keywords, with * and / binding tighter than + and -.
  const math = (nodes: readonly Node[], channels: Record<string, number>): number => {
    let at = 0;
    const primary = (): number => {
      const node = nodes[at++];
      if (node?.kind === 'number') return node.value;
      if (node?.kind === 'word') {
        const value = channels[node.value];
        assert.ok(value !== undefined, `channel ${node.value}`);
        return value;
      }
      assert.equal(node?.kind, 'call');
      if (node?.kind !== 'call') return Number.NaN;
      const values = node.args.map((arg) => math(arg, channels));
      if (node.name === 'calc' || node.name === '') return values[0] ?? Number.NaN;
      if (node.name === 'min') return Math.min(...values);
      if (node.name === 'max') return Math.max(...values);
      if (node.name === 'clamp') return Math.max(values[0] ?? 0, Math.min(values[1] ?? 0, values[2] ?? 0));
      throw new Error(`no ${node.name}()`);
    };
    const product = (): number => {
      let value = primary();
      for (let next = nodes[at]; next?.kind === 'operator' && '*/'.includes(next.value); next = nodes[at]) {
        at++;
        value = next.value === '*' ? value * primary() : value / primary();
      }
      return value;
    };
    let value = product();
    for (let next = nodes[at]; next?.kind === 'operator'; next = nodes[at]) {
      at++;
      value = next.value === '+' ? value + product() : value - product();
    }
    assert.equal(at, nodes.length, 'whole expression read');
    return value;
  };
  return property;
}

const off = (a: string, b: string): number =>
  Math.max(
    ...[1, 3, 5].map((i) => Math.abs(Number.parseInt(a.slice(i, i + 2), 16) - Number.parseInt(b.slice(i, i + 2), 16))),
  );

/** Every colour the stylesheet makes for a brand that differs from the script's, by more than a byte of rounding. */
function disagreements(input: BrandInput): string[] {
  const css = stylesheet(input);
  const brand = defineBrand(input);
  const out: string[] = [];
  for (const name of COLOR_NAMES) {
    const color = brand.colors[name];
    for (const mode of ['light', 'dark'] as const) {
      const expected: [string, string][] = [
        ...color[mode].map((hex, i): [string, string] => [`--cz-${name}-${i + 1}`, hex]),
        [`--cz-on-${name}`, color.on[mode]],
        [`--cz-${name}-indicator`, color.indicator[mode]],
        [`--cz-${name}-on-indicator`, color.onIndicator[mode]],
      ];
      for (const [property, hex] of expected) {
        const got = linearToHex(css(property, mode));
        if (off(got, hex) > 1) out.push(`${mode} ${property}: css ${got}, script ${hex}`);
      }
    }
  }
  return out;
}

// Light seeds whose fills carry dark labels and need an indicator of their own, the extremes, and given papers.
const HARD: Record<string, BrandInput> = {
  sage: { primary: '#66736c' },
  yellow: { primary: '#facc15' },
  'pale grey': { primary: '#d4d4d4' },
  lime: { primary: '#84cc16' },
  cyan: { primary: '#00ffff' },
  'near white': { primary: '#fefefe' },
  'near black': { primary: '#0a0a0a' },
  'every hue given': {
    primary: '#facc15',
    secondary: '#00ffff',
    accent: '#84cc16',
    danger: '#fefefe',
    warning: '#d4d4d4',
    success: '#0a0a0a',
    info: '#7c3aed',
  },
  'a cream paper and black ink': { primary: '#245c46', paper: '#efe9dc', ink: '#000000' },
  'a light dark paper and white ink': { primary: '#84cc16', dark: { paper: '#3a3a3a', ink: '#ffffff' } },
  'dark seeds of their own': { primary: '#facc15', dark: { primary: '#050505', danger: '#ffffff' } },
};

describe('the stylesheet computes the same colours as the script', () => {
  for (const [label, input] of Object.entries(HARD)) {
    test(label, () => assert.deepEqual(disagreements(input), []));
  }

  test('an unset stand-in colour takes the scale it stands in for', () => {
    const css = stylesheet({ primary: '#facc15' });
    for (const mode of ['light', 'dark'] as const) {
      assert.deepEqual(css('--cz-secondary-indicator', mode), css('--cz-neutral-indicator', mode));
      assert.deepEqual(css('--cz-accent-on-indicator', mode), css('--cz-primary-on-indicator', mode));
    }
  });
});
