import assert from 'node:assert/strict';
import { readdirSync, readFileSync } from 'node:fs';
import { test } from 'node:test';

/*
 * The house rules for every hand-written stylesheet, read without a browser: layers, hover, no lines, weight,
 * logical sides, motion and stacking from tokens, corners from tokens, and settings that survive a density change.
 * A rule that must break one of them is listed in ALLOWED below with its reason; an entry nothing needs fails too.
 */

const SRC = new URL('../src/', import.meta.url);
// Generated from the brand recipe and the springs; their own tests hold them.
const GENERATED = new Set(['core/brand.css', 'core/springs.css']);

interface Decl {
  readonly prop: string;
  readonly value: string;
  readonly line: number;
}
interface Block {
  readonly kind: 'root' | 'at' | 'rule';
  readonly name: string;
  readonly prelude: string;
  readonly line: number;
  readonly parent: Block | null;
  readonly children: Block[];
  readonly decls: Decl[];
  /** A statement at-rule such as `@layer a, b;`. */
  readonly statement?: boolean;
}

/** A small CSS reader: blocks, statements and declarations with their lines; comments, strings and brackets kept whole. */
function parse(text: string): Block {
  const root: Block = { kind: 'root', name: '', prelude: '', line: 1, parent: null, children: [], decls: [] };
  const stack: Block[] = [root];
  let buf = '';
  let bufLine = 1;
  let line = 1;
  const top = (): Block => stack[stack.length - 1] as Block;
  const take = (chunk: string): void => {
    if (!buf.trim() && chunk.trim()) bufLine = line;
    buf += chunk;
    line += chunk.split('\n').length - 1;
  };
  const flush = (): void => {
    const raw = buf.trim();
    buf = '';
    if (!raw) return;
    if (raw.startsWith('@')) {
      const [, name = '', prelude = ''] = /^@([\w-]+)\s*([\s\S]*)$/.exec(raw) ?? [];
      top().children.push({
        kind: 'at',
        name,
        prelude: prelude.trim(),
        line: bufLine,
        parent: top(),
        children: [],
        decls: [],
        statement: true,
      });
      return;
    }
    const colon = raw.indexOf(':');
    if (colon < 0) return;
    top().decls.push({
      prop: raw.slice(0, colon).trim(),
      value: raw
        .slice(colon + 1)
        .replace(/!\s*important\s*$/i, '')
        .trim(),
      line: bufLine,
    });
  };
  for (let i = 0; i < text.length; ) {
    const c = text[i] as string;
    if (c === '/' && text[i + 1] === '*') {
      const end = text.indexOf('*/', i + 2) + 2;
      line += text.slice(i, end).split('\n').length - 1;
      buf += ' ';
      i = end;
      continue;
    }
    if (c === '"' || c === "'") {
      let j = i + 1;
      while (j < text.length && text[j] !== c) j += text[j] === '\\' ? 2 : 1;
      take(text.slice(i, j + 1));
      i = j + 1;
      continue;
    }
    if (c === '(') {
      let depth = 0;
      let j = i;
      for (; j < text.length; j++) {
        if (text[j] === '(') depth++;
        else if (text[j] === ')' && --depth === 0) break;
      }
      take(text.slice(i, j + 1).replace(/\/\*[\s\S]*?\*\//g, ' '));
      i = j + 1;
      continue;
    }
    if (c === '{') {
      const prelude = buf.trim().replace(/\s+/g, ' ');
      buf = '';
      const at = /^@([\w-]+)\s*([\s\S]*)$/.exec(prelude);
      const block: Block = {
        kind: at ? 'at' : 'rule',
        name: at?.[1] ?? '',
        prelude: at ? (at[2] ?? '').trim() : prelude,
        line: bufLine,
        parent: top(),
        children: [],
        decls: [],
      };
      top().children.push(block);
      stack.push(block);
      i++;
      continue;
    }
    if (c === '}') {
      flush();
      stack.pop();
      i++;
      continue;
    }
    if (c === ';') {
      flush();
      i++;
      continue;
    }
    take(c);
    i++;
  }
  return root;
}

/** Splits on a separator at the top level, outside brackets. */
function split(value: string, separator: RegExp): string[] {
  const out: string[] = [];
  let depth = 0;
  let current = '';
  for (const ch of value) {
    if (ch === '(' || ch === '[') depth++;
    if (ch === ')' || ch === ']') depth--;
    if (depth === 0 && separator.test(ch)) {
      if (current.trim()) out.push(current.trim());
      current = '';
    } else current += ch;
  }
  if (current.trim()) out.push(current.trim());
  return out;
}

interface Rule {
  readonly file: string;
  readonly selector: string;
  /** The at-rules around the rule, innermost first, as `@name prelude`. */
  readonly within: string[];
  readonly keyframes: boolean;
  readonly decls: Decl[];
  readonly line: number;
}

const files = [
  ...['core/tokens.css', 'core/roles.css', 'core/base.css', 'core/motion.css'],
  ...readdirSync(new URL('components/', SRC))
    .filter((name) => name.endsWith('.css'))
    .sort()
    .map((name) => `components/${name}`),
  'icons/icon.css',
].filter((file) => !GENERATED.has(file));
const sheets = files.map((file) => ({ file, root: parse(readFileSync(new URL(file, SRC), 'utf8')) }));

const rules: Rule[] = [];
for (const { file, root } of sheets) {
  const visit = (block: Block, within: string[]): void => {
    for (const child of block.children) {
      if (child.kind === 'rule') {
        rules.push({
          file,
          selector: child.prelude,
          within,
          keyframes: within.some((at) => /^@[\w-]*keyframes\b/.test(at)),
          decls: child.decls,
          line: child.line,
        });
        visit(child, within);
      } else if (!child.statement) visit(child, [`@${child.name} ${child.prelude}`, ...within]);
    }
  };
  visit(root, []);
}

const inForced = (rule: Rule): boolean => rule.within.some((at) => /forced-colors:\s*active/.test(at));

interface Problem {
  readonly check: string;
  readonly file: string;
  readonly selector: string;
  readonly prop: string;
  readonly text: string;
}

/**
 * The exceptions, each with why. An entry matches a problem of its check in its file whose selector contains the
 * entry's selector and whose property is the entry's property, where given.
 */
const ALLOWED: readonly {
  readonly check: string;
  readonly file: string;
  readonly selector?: string;
  readonly prop?: string;
  readonly why: string;
}[] = [
  {
    check: 'physical',
    file: 'core/base.css',
    selector: '.cz-button',
    prop: 'inset',
    why: 'a touch target is centred on its control by a half inset and a half translate, which centre either way a page runs',
  },
  {
    check: 'physical',
    file: 'core/motion.css',
    selector: '.cz-glide',
    prop: 'left',
    why: 'the glide behaviour places the plate by a translate it measures from the physical left edge',
  },
  {
    check: 'physical',
    file: 'core/motion.css',
    selector: '.cz-tip',
    prop: 'left',
    why: 'the tooltips behaviour places the tip by a translate in page pixels from the left',
  },
  {
    check: 'physical',
    file: 'components/context-menu.css',
    selector: '.cz-menu[data-at]',
    prop: 'left',
    why: "a context menu opens where the pointer is: the behaviour writes the pointer's page x",
  },
  {
    check: 'physical',
    file: 'components/canvas.css',
    selector: '.cz-canvas-world',
    prop: 'left',
    why: 'a canvas is a drawing in page coordinates: the behaviour pans the world by a translate from its top left',
  },
  {
    check: 'physical',
    file: 'components/canvas.css',
    selector: '.cz-canvas-name',
    prop: 'left',
    why: "a frame's name sits at the frame's top left, which the behaviour writes in canvas coordinates",
  },
  {
    check: 'physical',
    file: 'components/canvas.css',
    selector: '.cz-selection',
    prop: 'left',
    why: "the selection box is placed by a translate from the selected shapes' left edge",
  },
  {
    check: 'physical',
    file: 'components/canvas.css',
    selector: '.cz-handle',
    why: 'resize handles sit on the compass points of the physical box they resize, and reach outward from it',
  },
  {
    check: 'physical',
    file: 'components/canvas.css',
    selector: '.cz-marquee',
    prop: 'left',
    why: 'the marquee is placed by a translate from where the drag began, in canvas coordinates',
  },
  {
    check: 'physical',
    file: 'components/findbar.css',
    selector: '.cz-find-plate',
    prop: 'left',
    why: "the plate is placed on a match's rectangle, measured from the host's left edge",
  },
  {
    check: 'physical',
    file: 'components/spreadsheet.css',
    selector: '.cz-spreadsheet-cursor',
    prop: 'left',
    why: "the cursor and range are placed on cells by their offsetLeft, the browser's physical offset",
  },
  {
    check: 'physical',
    file: 'components/spreadsheet.css',
    selector: '.cz-spreadsheet-editor',
    prop: 'left',
    why: "the cell editor is placed on its cell's measured box",
  },
  {
    check: 'physical',
    file: 'components/tree.css',
    selector: '.cz-tree-drop',
    prop: 'left',
    why: 'the drop line is placed by the behaviour at a measured left',
  },
  {
    check: 'physical',
    file: 'components/tree.css',
    selector: '.cz-tree-ghost',
    prop: 'left',
    why: 'the drag ghost follows the pointer by a translate of its clientX',
  },
  {
    check: 'density',
    file: 'core/tokens.css',
    selector: '[data-cz-density]',
    prop: '--cz-field-text',
    why: 'every field types at 16 px on a touch screen whatever its density, or Safari on iPhone zooms in; it is written where density is so it wins over each density',
  },
  {
    check: 'duration',
    file: 'icons/icon.css',
    selector: '.cz-ani',
    prop: 'animation-duration',
    why: "an icon's own clock: each icon's stylesheet sets its track's length, and this is the length when it says nothing",
  },
];

const used = new Set<number>();
/** The problems no exception covers, as readable lines. */
function report(found: Problem[]): string[] {
  return found
    .filter((problem) => {
      const index = ALLOWED.findIndex(
        (entry) =>
          entry.check === problem.check &&
          entry.file === problem.file &&
          (entry.selector === undefined || problem.selector.includes(entry.selector)) &&
          (entry.prop === undefined || entry.prop === problem.prop),
      );
      if (index >= 0) used.add(index);
      return index < 0;
    })
    .map((problem) => `${problem.file} ${problem.selector.replace(/\s+/g, ' ').slice(0, 90)} { ${problem.text} }`);
}

const problem = (check: string, rule: Rule, decl: Decl, text?: string): Problem => ({
  check,
  file: rule.file,
  selector: rule.selector,
  prop: decl.prop,
  text: text ?? `${decl.prop}: ${decl.value.replace(/\s+/g, ' ').slice(0, 100)}`,
});

const LAYERS = 'crumza.tokens,crumza.base,crumza.components';
const layerOf = (file: string): string =>
  file === 'core/tokens.css' || file === 'core/roles.css'
    ? 'crumza.tokens'
    : file === 'core/base.css'
      ? 'crumza.base'
      : 'crumza.components';

test('every stylesheet opens with the layer order and keeps each rule in its layer', () => {
  const found: string[] = [];
  for (const { file, root } of sheets) {
    const [first, ...rest] = root.children;
    if (!first?.statement || first.name !== 'layer' || first.prelude.replace(/\s/g, '') !== LAYERS)
      found.push(`${file}: does not open with @layer ${LAYERS}`);
    for (const block of rest) {
      if (block.kind !== 'at' || block.name !== 'layer' || block.statement) {
        found.push(`${file}:${block.line} outside a layer`);
        continue;
      }
      if (block.prelude === layerOf(file)) continue;
      // A component may name its own settings as tokens, on the root and where density changes, and nothing else.
      const settings =
        block.prelude === 'crumza.tokens' &&
        file.startsWith('components/') &&
        block.children.every(
          (rule) =>
            rule.kind === 'rule' &&
            split(rule.prelude, /,/).every((s) => s === ':root' || s === '[data-cz-density]') &&
            rule.decls.every((decl) => decl.prop.startsWith('--cz-')),
        );
      if (!settings) found.push(`${file}:${block.line} @layer ${block.prelude}`);
    }
  }
  assert.deepEqual(found, []);
});

test('settings restated where density changes are only the ones that follow density', () => {
  const found: Problem[] = [];
  for (const rule of rules) {
    if (!split(rule.selector, /,/).includes('[data-cz-density]')) continue;
    for (const decl of rule.decls) if (!/var\(--cz-/.test(decl.value)) found.push(problem('density', rule, decl));
  }
  assert.deepEqual(report(found), []);
});

test('every hover look sits inside (hover: hover)', () => {
  const found: Problem[] = [];
  for (const rule of rules) {
    if (!rule.selector.includes(':hover')) continue;
    if (rule.within.some((at) => /\((any-)?hover:\s*hover\)/.test(at))) continue;
    found.push({
      check: 'hover',
      file: rule.file,
      selector: rule.selector,
      prop: '',
      text: 'hover outside (hover: hover)',
    });
  }
  assert.deepEqual(report(found), []);
});

const LINES =
  /^(border(-(top|right|bottom|left|block|inline)(-(start|end))?)?(-(width|style|color))?|outline(-(width|style|color))?|box-shadow|text-shadow|-webkit-text-stroke)$/;

test('no borders, shadows or outlines outside forced colours', () => {
  const found: Problem[] = [];
  for (const rule of rules) {
    if (inForced(rule) || rule.keyframes) continue;
    for (const decl of rule.decls) {
      const line = LINES.test(decl.prop) && !/^(0|none|0 none|none 0|transparent|0px)$/.test(decl.value);
      const shadow = decl.prop === 'filter' && decl.value.includes('drop-shadow');
      if (line || shadow) found.push(problem('lines', rule, decl));
    }
  }
  assert.deepEqual(report(found), []);
});

test('all type is weight 400', () => {
  const found: Problem[] = [];
  for (const rule of rules) {
    for (const decl of rule.decls) {
      const weight =
        decl.prop === 'font-weight' && !/^(400|normal|inherit|var\(--cz-w-(text|label|display)\))$/.test(decl.value);
      const token = /^--cz-w-/.test(decl.prop) && decl.value !== '400';
      const shorthand = decl.prop === 'font' && decl.value !== 'inherit';
      if (weight || token || shorthand) found.push(problem('weight', rule, decl));
    }
  }
  assert.deepEqual(report(found), []);
});

// Properties that name a physical inline side, and values that place by one.
const PHYSICAL =
  /^(left|right|(margin|padding|scroll-margin|scroll-padding)-(left|right)|border-(left|right)(-\w+)?|border-(top|bottom)-(left|right)-radius)$/;
const SIDE_WORD = /(^|[\s,(])(left|right)([\s,)]|$)/;

test('inline sides are logical, so a right-to-left page mirrors', () => {
  const found: Problem[] = [];
  for (const rule of rules) {
    if (rule.keyframes) continue;
    for (const decl of rule.decls) {
      if (decl.prop.startsWith('--')) continue;
      const value = decl.value.replace(/url\([^)]*\)/g, '');
      const parts = split(value, /\s/);
      if (PHYSICAL.test(decl.prop)) found.push(problem('physical', rule, decl));
      else if (/^(text-align|float|clear)$/.test(decl.prop) && /\b(left|right)\b/.test(value))
        found.push(problem('physical', rule, decl));
      else if (/^(margin|padding|inset)$/.test(decl.prop) && parts.length === 4 && parts[1] !== parts[3])
        found.push(problem('physical', rule, decl));
      else if (
        /^(transform-origin|background-position|mask-position|-webkit-mask-position|object-position|clip-path|background|mask|-webkit-mask)$/.test(
          decl.prop,
        ) &&
        SIDE_WORD.test(value.replace(/to (left|right)/g, ''))
      )
        found.push(problem('physical', rule, decl));
    }
  }
  assert.deepEqual(report(found), []);
});

// A time written in a value, other than nothing at all.
const TIME = /(?<![\w.#-])(\d*\.?\d+)(ms|s)\b/g;
const EASE = /(?<![\w-])(ease|ease-in|ease-out|ease-in-out|cubic-bezier\(|linear\()/;
// Tokens are where times are written; the generated springs are left out above.
const TIMED = (file: string): boolean => file !== 'core/tokens.css';

test('durations and easings come from the motion tokens', () => {
  const found: Problem[] = [];
  for (const rule of rules) {
    if (!TIMED(rule.file)) continue;
    for (const decl of rule.decls) {
      const value = decl.value.replace(/url\([^)]*\)/g, '');
      const times = [...value.matchAll(TIME)].filter((m) => Number.parseFloat(m[1] ?? '0') !== 0);
      if (times.length) found.push(problem('duration', rule, decl));
      const timing = /^(transition|animation)(-timing-function)?$/.test(decl.prop);
      if (timing && EASE.test(value.replace(/var\([^()]*(\([^()]*\))?[^()]*\)/g, '')))
        found.push(problem('easing', rule, decl));
    }
  }
  assert.deepEqual(report(found), []);
});

// What a frame may change without the browser placing anything again. A custom property counts by what it feeds.
const PAINTED =
  /^(opacity|translate|rotate|scale|transform|filter|color|clip-path|background-(color|position|size)|--[\w-]+)$/;

test('an animation that never ends changes nothing the page has to lay out', () => {
  // Safari lays the whole page out again on each frame in which two parts change shape, such as two spinners.
  const keyframes = new Map<string, Rule[]>();
  for (const rule of rules) {
    const name = rule.within.map((at) => /^@keyframes\s+([\w-]+)/.exec(at)?.[1]).find((one) => one !== undefined);
    if (name) keyframes.set(name, [...(keyframes.get(name) ?? []), rule]);
  }
  const endless = new Set<string>();
  for (const { decls } of rules) {
    for (const { prop, value } of decls) {
      if (prop !== 'animation') continue;
      const names = split(value, /,/)
        .filter((one) => /\binfinite\b/.test(one))
        .flatMap((one) => split(one, /\s/));
      for (const name of names) if (keyframes.has(name)) endless.add(name);
    }
  }
  assert.ok(endless.size > 5, `found ${endless.size} endless animations`);
  const found = [...endless].flatMap((name) =>
    (keyframes.get(name) ?? []).flatMap((rule) =>
      rule.decls
        .filter((decl) => !PAINTED.test(decl.prop) && !/^animation-/.test(decl.prop))
        .map((decl) => problem('layout', { ...rule, selector: `@keyframes ${name} ${rule.selector}` }, decl)),
    ),
  );
  assert.deepEqual(report(found), []);
});

test('stacking uses the z-index scale', () => {
  const found: Problem[] = [];
  for (const rule of rules) {
    for (const decl of rule.decls) {
      if (decl.prop !== 'z-index') continue;
      const token = /^var\(--cz-z-[a-z]+\)$/.test(decl.value);
      const step = /^calc\(var\(--cz-z-[a-z]+\) [+-] \d\)$/.test(decl.value);
      if (!token && !step && decl.value !== 'auto') found.push(problem('z-index', rule, decl));
    }
  }
  assert.deepEqual(report(found), []);
});

test('corners follow the corner tokens, so sharp corners reach every part', () => {
  const found: Problem[] = [];
  for (const rule of rules) {
    if (inForced(rule)) continue;
    for (const decl of rule.decls) {
      if (!/radius$/.test(decl.prop) && decl.prop !== '--_r' && decl.prop !== '--_glide-radius') continue;
      // A circle stays a circle: dots, thumbs and round marks are shapes, not corners.
      const literal = decl.value
        .replace(/var\([^()]*(\([^()]*\))?[^()]*\)/g, '')
        .match(/(?<![\w.-])\d*\.?\d+(px|em|rem)\b/g);
      if (literal?.some((length) => Number.parseFloat(length) !== 0)) found.push(problem('radius', rule, decl));
    }
  }
  assert.deepEqual(report(found), []);
});

test('every exception is still needed', () => {
  const stale = ALLOWED.filter((_, index) => !used.has(index)).map(
    (entry) => `${entry.check} ${entry.file} ${entry.selector ?? ''}`,
  );
  assert.deepEqual(stale, []);
});
