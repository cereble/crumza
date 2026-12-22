import { readFileSync } from 'node:fs';
import { type CDPSession, expect, type Page, test } from '@playwright/test';
import { DOCS, openDocs, openPlayground, playground, watchConsole } from './page.ts';

/*
 * Forced colours (Windows High Contrast): the system replaces every fill, so there a part says with an outline, a
 * system colour or the highlight what a fill says elsewhere. These read the page as the browser draws it then.
 */

test.beforeEach(async ({ page, browserName }) => {
  test.skip(browserName !== 'chromium', 'forced colours can only be emulated in Chromium');
  await page.emulateMedia({ forcedColors: 'active' });
});

/** One rule written for forced colours: where it applies, and the colours and lines it asks for. */
interface Look {
  readonly selector: string;
  readonly pseudo: string;
  readonly asks: readonly (readonly [prop: string, value: string])[];
}

/** The blocks a stylesheet writes for forced colours, each with its braces balanced. */
function forcedBlocks(css: string): string {
  const blocks: string[] = [];
  for (const { index } of css.matchAll(/@media[^{};]*forced-colors:\s*active/g)) {
    let end = css.indexOf('{', index) + 1;
    for (let depth = 1; depth > 0; end++) depth += css[end] === '{' ? 1 : css[end] === '}' ? -1 : 0;
    blocks.push(css.slice(index, end));
  }
  return blocks.join('\n');
}

/** The looks a built stylesheet writes for forced colours. A page on disk may not read its own linked stylesheet. */
const looksIn = (page: Page, sheet: string): Promise<Look[]> =>
  page.evaluate(
    (text) => {
      const looks: Look[] = [];
      // A selector list, split at the commas outside brackets.
      const each = (list: string): string[] => {
        const out = [''];
        let depth = 0;
        for (const ch of list) {
          depth += '(['.includes(ch) ? 1 : ')]'.includes(ch) ? -1 : 0;
          if (ch === ',' && depth === 0) out.push('');
          else out[out.length - 1] += ch;
        }
        return out.map((selector) => selector.trim());
      };
      const walk = (rules: CSSRuleList): void => {
        for (const rule of rules) {
          if (rule instanceof CSSMediaRule) {
            if (matchMedia(rule.conditionText).matches) walk(rule.cssRules);
          } else if (rule instanceof CSSStyleRule) {
            const asks = [...rule.style]
              .filter((prop) => /^(color|background-color|outline-(style|width|color))$/.test(prop))
              .map((prop) => [prop, rule.style.getPropertyValue(prop)] as const)
              .filter(([, value]) => !value.includes('var('));
            for (const selector of each(rule.selectorText)) {
              const pseudo = /::(before|after)$/.exec(selector)?.[0] ?? '';
              const host = pseudo ? selector.slice(0, -pseudo.length) : selector;
              if (asks.length && !host.includes('::')) looks.push({ selector: host, pseudo, asks });
            }
          }
        }
      };
      const sheet = new CSSStyleSheet();
      sheet.replaceSync(text);
      walk(sheet.cssRules);
      return looks;
    },
    forcedBlocks(readFileSync(new URL(sheet), 'utf8')),
  );

/**
 * What a person with forced colours would miss inside `scope`, as readable lines:
 * - a look written for them that a more specific everyday rule beats;
 * - a mark, which is a mask filled with colour, in a colour of the kit's or in the one behind it;
 * - words too close to what is behind them. The browser draws a plate of the page's colour behind words, unless their
 *   part opts out with `forced-color-adjust: none`, so words in the highlight's text colour vanish on it.
 */
const missed = (page: Page, looks: readonly Look[], scope = 'body'): Promise<string[]> =>
  page.evaluate(
    ({ looks, scope }) => {
      const root = document.querySelector(scope);
      if (!root) return [`nothing matches ${scope}`];
      const out = new Set<string>();
      const name = (el: Element): string => `${el.tagName.toLowerCase()}.${[...el.classList].slice(0, 2).join('.')}`;
      const drawn = (el: Element): boolean =>
        el.getBoundingClientRect().width > 0 && el.checkVisibility({ opacityProperty: true, visibilityProperty: true });
      const has = (el: Element, pseudo: string): boolean =>
        !pseudo || !['none', 'normal'].includes(getComputedStyle(el, pseudo).content);

      // A value as the browser reports it, worked out once on an element that keeps its own colours.
      const sample = document.body.appendChild(document.createElement('i'));
      sample.style.cssText = 'position:absolute;forced-color-adjust:none;outline:1px solid';
      const known = new Map<string, string>();
      const resolve = (prop: string, value: string): string => {
        const key = `${prop}:${value}`;
        if (!known.has(key)) {
          sample.style.setProperty(prop, value);
          known.set(key, getComputedStyle(sample).getPropertyValue(prop));
        }
        return known.get(key) as string;
      };

      // Each element's asks, property by property: the look that shows must be one of them.
      const asked = new Map<string, { el: Element; pseudo: string; prop: string; values: string[]; by: string }>();
      const ids = new Map<Element, number>();
      for (const { selector, pseudo, asks } of looks)
        for (const el of root.querySelectorAll(selector)) {
          if (!drawn(el) || !has(el, pseudo)) continue;
          if (!ids.has(el)) ids.set(el, ids.size);
          for (const [prop, value] of asks) {
            const key = `${ids.get(el)}${pseudo} ${prop}`;
            const ask = asked.get(key) ?? { el, pseudo, prop, values: [], by: '' };
            ask.values.push(resolve(prop, value));
            ask.by = `${selector}${pseudo}`;
            asked.set(key, ask);
          }
        }
      for (const { el, pseudo, prop, values, by } of asked.values()) {
        const shows = getComputedStyle(el, pseudo || null).getPropertyValue(prop);
        // No fill is the page's colour with nothing of it showing.
        if (values.includes('rgba(0, 0, 0, 0)') && shows.endsWith(', 0)')) continue;
        // A line that is not drawn has no colour or width of its own to compare.
        if (prop.startsWith('outline-') && prop !== 'outline-style')
          if (getComputedStyle(el, pseudo || null).outlineStyle === 'none') continue;
        if (!values.includes(shows)) out.add(`${by} asks for ${prop} ${values.join(' or ')}, and ${shows} shows`);
      }

      const pen = document.createElement('canvas').getContext('2d', { willReadFrequently: true });
      const rgba = (color: string): readonly number[] => {
        if (!pen) return [0, 0, 0, 0];
        pen.clearRect(0, 0, 1, 1);
        pen.fillStyle = color;
        pen.fillRect(0, 0, 1, 1);
        return [...pen.getImageData(0, 0, 1, 1).data];
      };
      const page = rgba('Canvas');
      // The highlight may let a little of the page through; a fill that lets most of it through is none.
      const fills = (color: string): boolean => (rgba(color)[3] ?? 0) > 200;
      const behind = (el: Element | null): readonly number[] => {
        for (let at = el; at; at = at.parentElement) {
          const fill = getComputedStyle(at).backgroundColor;
          if (fills(fill)) return rgba(fill);
        }
        return page;
      };
      const light = (color: readonly number[]): number => {
        const [r = 0, g = 0, b = 0] = color.map((v) => (v <= 10 ? v / 3295 : ((v / 255 + 0.055) / 1.055) ** 2.4));
        return 0.2126 * r + 0.7152 * g + 0.0722 * b;
      };
      const contrast = (a: readonly number[], b: readonly number[]): number =>
        (Math.max(light(a), light(b)) + 0.05) / (Math.min(light(a), light(b)) + 0.05);

      const system = new Set(
        ['Canvas', 'CanvasText', 'LinkText', 'ButtonFace', 'ButtonText', 'GrayText', 'Highlight', 'HighlightText'].map(
          (color) => resolve('color', color),
        ),
      );
      for (const el of root.querySelectorAll('*'))
        for (const pseudo of ['', '::before', '::after']) {
          const cs = getComputedStyle(el, pseudo || null);
          // One wiped away or not shown yet, as an unchosen option's tick is, has nothing to show.
          if (cs.maskImage === 'none' || cs.backgroundImage !== 'none' || cs.opacity === '0') continue;
          if (!drawn(el) || !has(el, pseudo) || !['none', 'inset(0px)'].includes(cs.clipPath)) continue;
          // A drawing seen through a mask, as the spinner's ring is, shows its own lines rather than a fill.
          if (el instanceof SVGElement && !pseudo) continue;
          const fill = cs.backgroundColor;
          // It lies on its own box, where the part draws one before it, or on the nearest fill around it.
          const box = pseudo === '::after' && has(el, '::before') ? getComputedStyle(el, '::before') : null;
          const boxed = box?.maskImage === 'none' && fills(box.backgroundColor);
          const under = boxed ? rgba(box.backgroundColor) : behind(pseudo ? el : el.parentElement);
          if (!system.has(fill)) out.add(`the mark ${name(el)}${pseudo} is ${fill}, which is no system colour`);
          else if (`${rgba(fill)}` === `${under}`) out.add(`the mark ${name(el)}${pseudo} is the colour behind it`);
        }

      const words = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
      for (let node = words.nextNode(); node; node = words.nextNode()) {
        const el = node.parentElement;
        if (!el || !node.textContent?.trim() || !drawn(el)) continue;
        if (el.closest('script, style, .cz-sr, :disabled, [aria-disabled="true"]')) continue;
        const cs = getComputedStyle(el);
        const ratio = contrast(rgba(cs.color), cs.forcedColorAdjust === 'none' ? behind(el) : page);
        if (ratio < 4.5) out.add(`words in ${name(el)} stand ${ratio.toFixed(1)}:1 from what is behind them`);
      }
      sample.remove();
      return [...out];
    },
    { looks, scope },
  );

/** Holds a state on every element at once, as DevTools does, or lets it go with no state. */
async function hold(session: CDPSession, ...states: string[]): Promise<void> {
  const { root } = await session.send('DOM.getDocument', { depth: 0 });
  const { nodeIds } = await session.send('DOM.querySelectorAll', { nodeId: root.nodeId, selector: 'body *' });
  await Promise.all(
    nodeIds.map((nodeId) => session.send('CSS.forcePseudoState', { nodeId, forcedPseudoClasses: states })),
  );
}

const PAGES = [
  { name: 'the docs', sheet: new URL('dist/docs.css', DOCS).href, open: (page: Page) => openDocs(page) },
  ...['desktop', 'design', 'harbor', 'sheets'].map((name) => ({
    name,
    sheet: new URL('desktop.css', playground(name)).href,
    open: (page: Page) => openPlayground(page, name),
  })),
];

for (const { name, sheet, open } of PAGES)
  test(`${name}: each look for forced colours shows, marks and words stand out, in every state`, async ({ page }) => {
    // Holding a state goes through the browser's own tools, which try to read the page's file, and say they may not.
    watchConsole(page, { allow: /'file:' URLs are treated as unique security origins/ });
    await open(page);
    await page.addStyleTag({ content: '*, ::before, ::after { transition: none !important }' });
    const looks = await looksIn(page, sheet);
    expect(looks.length).toBeGreaterThan(50);
    expect(await missed(page, looks), 'at rest').toEqual([]);

    const session = await page.context().newCDPSession(page);
    await session.send('DOM.enable');
    await session.send('CSS.enable');
    for (const states of [['hover'], ['focus', 'focus-visible']]) {
      await hold(session, ...states);
      expect.soft(await missed(page, looks), states.join(' and ')).toEqual([]);
    }
    await hold(session);

    const popovers = await page.locator('[popover]').count();
    for (let i = 0; i < popovers; i++) {
      const popover = page.locator('[popover]').nth(i);
      await popover.evaluate((el: HTMLElement, i) => {
        el.dataset.open = `${i}`;
        el.showPopover();
      }, i);
      expect.soft(await missed(page, looks, `[data-open="${i}"]`), `popover ${i} open`).toEqual([]);
      await popover.evaluate((el: HTMLElement) => el.hidePopover());
    }
  });

test('what is chosen fills with the highlight', async ({ page }) => {
  const fills = (selector: string): Promise<boolean[]> =>
    page.locator(selector).evaluateAll((all) =>
      all.map((el) => {
        const sample = document.body.appendChild(document.createElement('i'));
        sample.style.cssText = 'background:Highlight;forced-color-adjust:none';
        const highlight = getComputedStyle(sample).backgroundColor;
        sample.remove();
        return getComputedStyle(el).backgroundColor === highlight;
      }),
    );
  await openDocs(page);
  expect(new Set(await fills('.cz-chip[aria-pressed="true"]'))).toEqual(new Set([true]));
  await openPlayground(page, 'harbor');
  expect(await fills('.cz-sidebar-item[aria-current="page"]')).toEqual([true]);
  await openPlayground(page, 'desktop');
  const file = page.locator('.cz-tree-item[aria-selected="true"]');
  expect(await fills('.cz-tree-item[aria-selected="true"] > .cz-tree-row')).toEqual([true]);
  // The focused row, and a chosen one in a tree that has focus, are painted by rules of their own.
  await file.focus();
  await expect.poll(() => fills('.cz-tree-item[aria-selected="true"] > .cz-tree-row')).toEqual([true]);
  await page.keyboard.press('ControlOrMeta+ArrowDown');
  await expect(file).not.toBeFocused();
  await expect.poll(() => fills('.cz-tree-item[aria-selected="true"] > .cz-tree-row')).toEqual([true]);
});

test('focus rings, edges and checked states show', async ({ page }) => {
  await openDocs(page);
  const result = await page.evaluate(() => {
    const boxes = [...document.querySelectorAll<HTMLInputElement>('.cz-box > input[type="checkbox"]')];
    const on = boxes.find((box) => box.checked);
    const off = boxes.find((box) => !box.checked && !box.indeterminate);
    const button = document.querySelector<HTMLElement>('.cz-button');
    const edge = button ? getComputedStyle(button).outlineStyle : 'none';
    button?.focus({ focusVisible: true } as FocusOptions);
    const ring = button ? Number.parseFloat(getComputedStyle(button).outlineWidth) : 0;
    return {
      checkedDiffers: !!on && !!off && getComputedStyle(on).backgroundColor !== getComputedStyle(off).backgroundColor,
      edge,
      ring,
    };
  });
  expect(result.checkedDiffers).toBe(true);
  expect(result.edge).toBe('solid');
  expect(result.ring).toBe(2);
});
