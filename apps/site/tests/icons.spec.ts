import { readFileSync } from 'node:fs';
import { expect, test } from '@playwright/test';
import { play, stop } from '../src/crumza/icons/icon';
import { iconSvg, reactName } from '../src/docs/icons/assets.ts';
import { ICONS } from '../src/docs/icons/index.ts';
import { matchesIcon, searchTerms } from '../src/icon-search.ts';
import { motionEnds, watchConsole } from './site-pages.ts';

test.beforeEach(({ page }) => watchConsole(page));

test('every icon can be found in the rendered field by its slug, name, React name and tags', async ({ page }) => {
  await page.goto('/icons/');
  const keywords = await page
    .locator('[data-icon-field] [data-slug]')
    .evaluateAll((items) =>
      Object.fromEntries(
        items.map((item) => [item.getAttribute('data-slug'), item.getAttribute('data-keywords') ?? '']),
      ),
    );
  const misses = ICONS.flatMap((doc) =>
    [doc.slug, doc.name, reactName(doc), ...doc.tags].filter(
      (term) => !matchesIcon(keywords[doc.slug] ?? '', searchTerms(term)),
    ),
  );
  expect(misses).toEqual([]);
  const query = page.getByRole('searchbox', { name: 'Search icons' });
  await query.fill('lock');
  await expect(page.locator('button[data-slug="clock"]')).toBeHidden();
  await expect(page.locator('button[data-slug="lock"]')).toBeVisible();
  await query.fill('icon-arrow-left');
  await expect(page.locator('button[data-slug="arrow-left"]')).toBeVisible();
});

test('a shared search and its solid style reach the preview, both snippets and the docs', async ({ page }) => {
  await page.goto('/icons/?q=zoom-in&style=solid');
  const cell = page.locator('button[data-slug="zoom-in"]');
  await expect(cell.locator('svg')).toHaveClass(/cz-ani-zoom-in/);
  await cell.click();
  const stage = page.getByRole('dialog', { name: 'Zoom in' });
  await expect(stage).toBeVisible();
  await expect(stage.locator('[data-icon-big] svg')).toHaveAttribute('data-variant', 'fill');
  await stage.locator('[data-icon-plays] label').filter({ hasText: 'Press' }).click();
  await expect(stage.locator('[data-framework=html] code')).toContainText('data-variant="fill"');
  await expect(stage.locator('[data-framework=react] code')).toContainText("'use client'");
  await expect(stage.locator('[data-framework=react] code')).toContainText('ZoomInIcon');
  await stage.locator('[data-icon-docs]').click();
  await expect(page).toHaveURL('/docs/icons/zoom-in/?style=solid');
  await expect(page.locator('[data-icons-style]:checked')).toHaveValue('fill');
  await expect(page.locator('[data-gallery-link]')).toHaveAttribute('href', '/icons/?q=zoom-in&style=solid');
});

test('keyboard focus keeps the inside of Cart plus flush with the preview', async ({ page }) => {
  await page.goto('/icons/?q=cart-plus&style=line');
  await page.locator('button[data-slug="cart-plus"]').click();
  const well = page.locator('[data-icon-well]');
  await expect(well).toBeVisible();
  await page.keyboard.press('Tab');
  await well.focus();
  await expect(well).toBeFocused();
  await expect
    .poll(() =>
      well.evaluate((button) => {
        const basket = button.querySelector('[data-icon-big] .cz-ani-cart-plus [data-fill="surface"]');
        return (
          button.matches(':focus-visible') &&
          !!basket &&
          getComputedStyle(basket).fill === getComputedStyle(button).backgroundColor
        );
      }),
    )
    .toBe(true);
});

test('an icon page opened in Solid shows its preview and both code samples in Solid', async ({ page }) => {
  await page.goto('/docs/icons/message-square-plus/?style=solid');
  const sample = page.locator('[data-sample="fill"]');
  await expect(sample.locator('svg.cz-ani')).toBeVisible();
  await expect(sample.locator('[data-framework=react] code')).toContainText('MessageSquarePlusIcon');
  await expect(sample.locator('[data-framework=html] code')).toContainText('cz-ani-message-square-plus');
  await expect(page.locator('[data-gallery-link]')).toHaveAttribute(
    'href',
    '/icons/?q=message-square-plus&style=solid',
  );
});

test('motion-only details stay hidden even before a category stylesheet arrives', () => {
  const missing: string[] = [];
  // Counted, so drawings the pattern below could no longer read fail the test rather than pass it with nothing checked.
  let parts = 0;
  const animated = ICONS.filter((doc) => doc.group !== 'Brands and social');
  expect(animated.length).toBeGreaterThan(ICONS.length / 2);
  for (const doc of animated) {
    const css = readFileSync(new URL(`../../../packages/ui/src/icons/${doc.slug}.css`, import.meta.url), 'utf8');
    for (const [tag, part] of iconSvg(doc).matchAll(/<[^>]+data-part="([^"]+)"[^>]*>/g)) {
      parts++;
      const rules = css.split(`.cz-ani-${doc.slug} [data-part="${part}"]`).slice(1);
      if (
        rules.some((rule) => /\bopacity:\s*0\s*(?:;|$)/.test(rule.split('}')[0] ?? '')) &&
        !tag.includes('opacity="0"')
      ) {
        missing.push(`${doc.slug} starts with a visible ${part}`);
      }
    }
  }
  expect(parts).toBeGreaterThan(animated.length * 2);
  expect(missing).toEqual([]);
});

test('Solid keeps its keyhole with only the icon styles on a bare page', async ({ page }) => {
  const lock = ICONS.find((doc) => doc.slug === 'lock');
  if (!lock) throw new Error('Missing Lock');
  const css = readFileSync(new URL('../../../packages/ui/src/icons/icon.css', import.meta.url), 'utf8');
  const svg = iconSvg(lock, { variant: 'fill', size: 192 });
  await page.setContent(`<style>${css} body{color:CanvasText;background:Canvas}</style>${svg}`);
  for (const theme of ['light', 'dark']) {
    await page.evaluate((mode) => {
      document.documentElement.style.colorScheme = mode;
    }, theme);
    const canvas = await page.locator('body').evaluate((el) => getComputedStyle(el).backgroundColor);
    await expect(page.locator('[data-fill=cutout]')).toHaveCSS('stroke', canvas);
    await expect(page.locator('[data-fill=solid]')).not.toHaveCSS('fill', canvas);
  }
});

test('Line paints a sheet in front only on a surface that names its colour, so a solid button shows its icon', async ({
  page,
}) => {
  const css = readFileSync(new URL('../../../packages/ui/src/icons/icon.css', import.meta.url), 'utf8');
  // Mail fills its envelope as a sheet; Camera carries the fill on its body as an attribute.
  const drawings = ['mail', 'camera'].map((slug) => {
    const doc = ICONS.find((icon) => icon.slug === slug);
    if (!doc) throw new Error(`Missing ${slug}`);
    return iconSvg(doc, { size: 48 });
  });
  await page.setContent(
    `<style>${css}</style><div id="button" style="background:rgb(40,80,240);color:#fff">${drawings.join('')}</div>`,
  );
  const sheets = page.locator('svg [data-fill="paper"], svg [fill*="--cz-ani-cutout"]');
  expect(await sheets.count()).toBeGreaterThan(1);
  for (const sheet of await sheets.all()) await expect(sheet).toHaveCSS('fill', 'none');
  // Named, the surface's colour hides what passes behind the sheet.
  await page.locator('#button').evaluate((el) => el.style.setProperty('--cz-ani-cutout', 'rgb(40, 80, 240)'));
  for (const sheet of await sheets.all()) await expect(sheet).toHaveCSS('fill', 'rgb(40, 80, 240)');
});

test('an unoutlined Solid cutout keeps its size before its motion sheet loads', async ({ page }) => {
  const crown = ICONS.find((doc) => doc.slug === 'crown');
  if (!crown) throw new Error('Missing Crown');
  const sheet = (name: string) =>
    readFileSync(new URL(`../../../packages/ui/src/icons/${name}.css`, import.meta.url), 'utf8');
  const svg = iconSvg(crown, { variant: 'fill', size: 192, trigger: null });
  await page.setContent(`<style>${sheet('icon')} body{background:Canvas;color:CanvasText}</style>${svg}`);
  const diamond = page.locator('[data-part=diamond] path');
  const canvas = await page.locator('body').evaluate((el) => getComputedStyle(el).backgroundColor);
  await expect(diamond).toHaveCSS('stroke', 'none');
  await expect(diamond).toHaveCSS('fill', canvas);
  await page.addStyleTag({ content: sheet('crown') });
  await expect(diamond).toHaveCSS('stroke', 'none');
  await expect(diamond).toHaveCSS('fill', canvas);
});

test('a solid flag keeps its check when forced colours replace the surrounding surface', async ({ page }) => {
  const flag = ICONS.find((doc) => doc.slug === 'flag');
  if (!flag) throw new Error('Missing Flag');
  const css = readFileSync(new URL('../../../packages/ui/src/icons/icon.css', import.meta.url), 'utf8');
  const svg = iconSvg(flag, { variant: 'fill' });
  await page.setContent(
    `<style>${css} html{color-scheme:light dark}body{--cz-ani-cutout:#17191e;background:Canvas;color:CanvasText}</style>${svg}`,
  );
  const check = page.locator('[data-fill=cutout]');
  await expect(check).toHaveCSS('stroke', 'rgb(23, 25, 30)');
  for (const colorScheme of ['light', 'dark'] as const) {
    await page.emulateMedia({ forcedColors: 'active', colorScheme });
    const canvas = await page.locator('body').evaluate((el) => getComputedStyle(el).backgroundColor);
    await expect(check).toHaveCSS('stroke', canvas);
    await expect(page.locator('[data-fill=solid]')).not.toHaveCSS('fill', canvas);
  }
});

test('a completed hover releases the drawing and still allows replay under the pointer', async ({ page }) => {
  const bolt = ICONS.find((doc) => doc.slug === 'bolt');
  if (!bolt) throw new Error('Missing Bolt');
  const css = ['icon', 'bolt']
    .map((slug) => readFileSync(new URL(`../../../packages/ui/src/icons/${slug}.css`, import.meta.url), 'utf8'))
    .join('\n');
  await page.setContent(`<style>${css}</style><div>${iconSvg(bolt, { size: 16 })}</div>`);
  const holder = page.locator('div');
  const svg = holder.locator('svg');
  await holder.hover();
  const count = await holder.evaluate(async (el) => {
    el.style.setProperty('--cz-ani-speed', '8');
    el.setAttribute('data-ani-trigger', '');
    const tracks = el.getAnimations({ subtree: true });
    await Promise.all(tracks.map((track) => track.finished));
    return tracks.length;
  });
  expect(count).toBeGreaterThan(0);
  const active = () => svg.evaluate((el) => el.getAnimations({ subtree: true }).length);
  expect(await active()).toBe(0);
  await svg.evaluate(play);
  expect(await active()).toBe(count);
  await svg.evaluate(stop);
  await expect.poll(active).toBe(0);
});

test('an old tab keeps its own intact lock when the gallery data changes', async ({ page }) => {
  await page.route('**/icons/data/lock.json*', async (route) => {
    const response = await route.fetch();
    const data = await response.json();
    data.revision = 'another-build';
    data.markup = '<svg data-incompatible></svg>';
    await route.fulfill({ response, json: data });
  });
  await page.goto('/icons/?q=lock&style=solid');
  await page.locator('button.icon-cell[data-slug="lock"]').click();
  await expect(page.locator('[data-icon-refresh]')).toBeVisible();
  const preview = page.locator('[data-icon-big] svg.cz-ani-lock');
  await expect(preview).toHaveAttribute('data-variant', 'fill');
  await page.getByRole('slider', { name: 'Size' }).press('End');
  await expect(preview).toHaveCSS('width', '192px');
  const colors = await preview.evaluate((svg) => {
    const body = svg.querySelector('[data-fill=solid]') as SVGPathElement;
    const slot = svg.querySelector('[data-fill=cutout]') as SVGPathElement;
    return [getComputedStyle(body).fill, getComputedStyle(slot).stroke, getComputedStyle(svg).color];
  });
  expect(colors[0]).toEqual(colors[2]);
  expect(colors[1]).not.toEqual(colors[0]);
  await expect(page.locator('[data-incompatible]')).toHaveCount(0);
});

test('the first icons play in full before any category stylesheet loads', async ({ page }) => {
  await page.route('**/icons/motion/*.css*', (route) => route.fulfill({ contentType: 'text/css', body: '' }));
  await page.goto('/icons/');
  const first = page.locator('button.icon-cell:not([data-motion-sheet]) > svg');
  await expect(first.first()).toBeVisible();
  const missing = await first.evaluateAll((icons) => {
    for (const svg of icons) svg.setAttribute('data-playing', '');
    return icons
      .filter((icon) => {
        const parts = icon.querySelectorAll('[data-part]');
        const animated = new Set(
          icon
            .getAnimations({ subtree: true })
            .filter((track) => track instanceof CSSAnimation)
            .map((track) => (track.effect as KeyframeEffect).target),
        );
        return !parts.length || [...parts].some((part) => !animated.has(part));
      })
      .map((icon) => icon.parentElement?.dataset.slug);
  });
  expect(missing).toEqual([]);
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await expect
    .poll(() =>
      first.evaluateAll(
        (icons) =>
          icons
            .flatMap((icon) => icon.getAnimations({ subtree: true }))
            .filter((track) => track instanceof CSSAnimation).length,
      ),
    )
    .toBe(0);
});

test('the open icon gives way to the ones beside it, in the order the field shows them', async ({ page }) => {
  await page.goto('/icons/?q=chevron');
  const order = await page.locator('button.icon-cell:not([hidden]) .icon-name').allTextContents();
  expect(order.length).toBeLessThan(40);
  const [first = '', second = '', third = ''] = order;
  const last = order.at(-1) ?? '';
  const stage = page.locator('[data-icon-stage]');
  const heading = stage.getByRole('heading', { level: 2 });
  await page.getByRole('button', { name: `${second} icon`, exact: true }).click();
  await expect(heading).toHaveText(second);
  await expect(stage.locator('[data-icon-place]')).toHaveText(`2 of ${order.length}`);

  // The arrows stand outside the window they change. They say who comes, and the install command follows.
  const next = stage.getByRole('button', { name: `Next icon, ${third}` });
  await motionEnds(stage);
  const [arrow, window] = [await next.boundingBox(), await stage.boundingBox()];
  if (!arrow || !window) throw new Error('The stage is not drawn');
  expect(arrow.x).toBeGreaterThan(window.x + window.width);
  await next.click();
  await expect(heading).toHaveText(third);
  const slug = await page.locator(`.icon-cell[data-name="${third}"]`).getAttribute('data-slug');
  await expect(stage.locator('.icon-install code')).toHaveText(`npx crumza add icon-${slug}`);
  await motionEnds(stage);
  expect(await stage.boundingBox()).toEqual(window);
  // A press that just misses an arrow is still for it, not for the page behind, which would close the window.
  await page.mouse.click(arrow.x + arrow.width / 2, arrow.y - 30);
  await expect(heading).toHaveText(order[3] ?? '');
  await page.keyboard.press('ArrowLeft');
  await expect(heading).toHaveText(third);

  // The keys turn too, all the way round, but a slider keeps them for itself.
  await page.keyboard.press('ArrowLeft');
  await page.keyboard.press('ArrowLeft');
  await expect(heading).toHaveText(first);
  await page.keyboard.press('ArrowLeft');
  await expect(heading).toHaveText(last);
  await stage.getByRole('slider', { name: 'Size' }).focus();
  await page.keyboard.press('ArrowRight');
  await expect(heading).toHaveText(last);

  // Drawn to the left across the well, the next one comes: after the last, the first again.
  const well = await stage.locator('[data-icon-well]').boundingBox();
  if (!well) throw new Error('The well is not drawn');
  const [x, y] = [well.x + well.width / 2, well.y + well.height / 2];
  await page.mouse.move(x, y);
  await page.mouse.down();
  await page.mouse.move(x - 60, y, { steps: 4 });
  await page.mouse.move(x - 160, y, { steps: 6 });
  await page.mouse.up();
  await expect(heading).toHaveText(first);

  // It goes home to the icon it ended on.
  await page.keyboard.press('Escape');
  await expect(stage).toBeHidden();
  await expect(page.getByRole('button', { name: `${first} icon`, exact: true })).toBeFocused();
});

test('the open icon reads at one size, and a phone shows its command without a scroll', async ({ page }) => {
  for (const [width, height] of [
    [1360, 900],
    [390, 844],
  ] as const) {
    await page.setViewportSize({ width, height });
    await page.goto('/icons/?q=heart');
    await page.locator('button.icon-cell[data-slug="heart"]').click();
    const stage = page.locator('[data-icon-stage]');
    await motionEnds(stage);
    const sizes = await stage.evaluate((dialog) => {
      const found = new Set<string>();
      const walker = document.createTreeWalker(dialog, NodeFilter.SHOW_TEXT);
      for (let node = walker.nextNode(); node; node = walker.nextNode()) {
        const parent = node.parentElement;
        if (node.textContent?.trim() && parent?.checkVisibility()) found.add(getComputedStyle(parent).fontSize);
      }
      return [...found].sort();
    });
    // The text size, and the small one of a choice's labels.
    expect(sizes, `${width} px`).toEqual(['12px', '14px']);
    await expect(stage.locator('.icon-install .cz-copy')).toBeInViewport({ ratio: 1 });
  }
});

test('X-ray reveals a nested stroke with reduced motion', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/icons/?q=paperclip');
  await page.locator('button.icon-cell[data-slug="paperclip"]').click();
  await page.locator('[data-icon-xray-toggle]').check();
  const sheet = page.locator('.icon-part [data-part="paper"]:has([data-part="writing"][data-xray-on])');
  await expect(sheet).toHaveCSS('opacity', '1');
  await expect(sheet.locator('[data-part="writing"]')).toHaveCSS('opacity', '1');
  await expect(sheet.locator('[data-part="line"]')).toHaveCSS('opacity', '0');
});

test('X-ray keeps the front chat bubble distinct from its contents in both styles', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  for (const style of ['line', 'solid']) {
    await page.goto(`/icons/?q=conversation&style=${style}`);
    await page.locator('button.icon-cell[data-slug="conversation"]').click();
    await page.locator('[data-icon-xray-toggle]').check();
    const bubble = page.locator('.icon-part [data-part="message"][data-xray-on] [data-fill="knockout"]');
    await expect(bubble).toBeVisible();
    const { fill, stroke, color } = await bubble.evaluate((path) => {
      const css = getComputedStyle(path);
      return { fill: css.fill, stroke: css.stroke, color: css.color };
    });
    expect(fill).not.toBe(stroke);
    expect(style === 'solid' ? fill : stroke).toBe(color);
  }
});

test('X-ray preserves both diagonals of the Solid close circle when separated and stacked', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/icons/?q=close-circle&style=solid');
  await page.locator('button.icon-cell[data-slug="close-circle"]').click();
  await page.locator('[data-icon-xray-toggle]').check();
  const box = page.locator('.icon-xray');
  const strokes = box.locator('.cz-ani-close-circle:has([data-fill="cutout"][data-xray-on]) [data-fill="cutout"]');
  await expect(strokes).toHaveCount(4);
  const cutout = await box
    .locator('.cz-ani-close-circle:has([data-part="rim"][data-xray-on]) [data-part="rising"]')
    .evaluate((part) => getComputedStyle(part).stroke);
  for (const stacked of [false, true, false]) {
    await box.evaluate((el, assembled) => el.toggleAttribute('data-stacked', assembled), stacked);
    const colors = await strokes.evaluateAll((parts) =>
      parts.map((part) => {
        const { color, stroke } = getComputedStyle(part);
        return { color, stroke };
      }),
    );
    expect(new Set(colors.map(({ stroke }) => stroke)).size).toBe(stacked ? 1 : 2);
    for (const { color, stroke } of colors) expect(stroke).toBe(stacked ? cutout : color);
  }
});

test('X-ray reveals the complete source page behind a separated copy', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  for (const style of ['line', 'solid']) {
    await page.goto(`/icons/?q=duplicate-text&style=${style}`);
    await page.locator('button.icon-cell[data-slug="duplicate-text"]').click();
    await page.locator('[data-icon-xray-toggle]').check();
    const box = page.locator('.icon-xray');
    const mask = style === 'line' ? '[data-fill="surface"]' : '[data-part="heading"]';
    const paint = style === 'line' ? 'fill' : 'stroke';
    const cover = box.locator(`.icon-part:has([data-part="source"][data-xray-on]) ${mask}`);
    const copy = box.locator(`[data-part="reprint"][data-xray-on] ${mask}`);
    await expect(cover).toHaveCSS(paint, 'rgba(0, 0, 0, 0)');
    await expect(copy).not.toHaveCSS(paint, 'rgba(0, 0, 0, 0)');
    await box.evaluate((el) => el.setAttribute('data-stacked', ''));
    await expect(cover).not.toHaveCSS(paint, 'rgba(0, 0, 0, 0)');
  }
});

test('X-ray keeps the Solid thumb cut out while the toggle tiles overlap', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  for (const slug of ['toggle-left', 'toggle-right']) {
    await page.goto(`/icons/?q=${slug}&style=solid`);
    await page.locator(`button.icon-cell[data-slug="${slug}"]`).click();
    await page.locator('[data-icon-xray-toggle]').check();
    const tiles = page.locator('.icon-part');
    await expect(tiles).toHaveCount(2);
    // Recreate the first frame without racing the spring.
    const front = await tiles.evaluateAll((parts) => {
      for (const part of parts) (part as HTMLElement).style.gridArea = '1 / 1';
      const hole = parts[0]?.querySelector('[data-fill="hole"]')?.getBoundingClientRect();
      if (!hole) return null;
      const top = document.elementFromPoint(hole.x + hole.width / 2, hole.y + hole.height / 2);
      return top?.closest('.icon-part')?.querySelector('[data-xray-on]')?.getAttribute('data-part');
    });
    expect(front).toBe('track');
  }
});

test('X-ray keeps the foreground window and its arrow visible as one icon', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  for (const style of ['line', 'solid']) {
    await page.goto(`/icons/?q=open-in-window&style=${style}`);
    await page.locator('button.icon-cell[data-slug="open-in-window"]').click();
    await page.locator('[data-icon-xray-toggle]').check();
    const tiles = page.locator('.icon-part');
    await expect(tiles).toHaveCount(3);
    const stacked = await tiles.evaluateAll((parts) => {
      parts[0]?.parentElement?.setAttribute('data-stacked', '');
      for (const part of parts) (part as HTMLElement).style.gridArea = '1 / 1';
      const pane = parts[0]?.querySelector('[data-part="window"] [data-fill="solid"]')?.getBoundingClientRect();
      if (!pane) return null;
      const top = document.elementFromPoint(pane.x + pane.width / 2, pane.y + pane.height / 2)?.closest('.icon-part');
      const active = top?.querySelector('[data-xray-on]');
      const arrow = top?.querySelector('[data-part="arrow"] path');
      if (!active || !arrow) return null;
      return {
        part: active.getAttribute('data-part'),
        ink: getComputedStyle(arrow).stroke === getComputedStyle(active).color,
      };
    });
    expect(stacked).toEqual({ part: 'window', ink: style === 'line' });
  }
});

test('X-ray shows the Bézier handle only after it clears the nib', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/icons/?q=bezier-handle');
  await page.locator('button.icon-cell[data-slug="bezier-handle"]').click();
  await page.locator('[data-icon-xray-toggle]').check();
  const handle = page.locator('.icon-part:has([data-part="handle"][data-xray-on])');
  await expect(handle).toHaveCSS('opacity', '1');
  await page.locator('.icon-xray').evaluate((box) => box.setAttribute('data-stacked', ''));
  await expect(handle).toHaveCSS('opacity', '0');
  await page.locator('.icon-xray').evaluate((box) => box.removeAttribute('data-stacked'));
  await expect(handle).toHaveCSS('opacity', '1');
});

test('X-ray reveals a hidden detail through the cover on its own tile only', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/icons/?q=gift');
  await page.locator('button.icon-cell[data-slug="gift"]').click();
  await page.locator('[data-icon-xray-toggle]').check();
  const tile = page.locator('.icon-part:has([data-part="heart"][data-xray-on])');
  const cover = tile.locator('[data-part="base"] > [data-fill="surface"]');
  await expect(cover).toHaveCSS('fill', 'rgba(0, 0, 0, 0)');
  const base = page.locator('.icon-part [data-part="base"][data-xray-on] > [data-fill="surface"]');
  await expect(base).not.toHaveCSS('fill', 'rgba(0, 0, 0, 0)');
  await page.locator('.icon-xray').evaluate((box) => box.setAttribute('data-stacked', ''));
  await expect(tile).toHaveCSS('opacity', '0');
  await expect(cover).not.toHaveCSS('fill', 'rgba(0, 0, 0, 0)');
});

test('X-ray retains the fixed corner and cutouts of the stacked window', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/icons/?q=expand-window&style=solid');
  await page.locator('button.icon-cell[data-slug="expand-window"]').click();
  await page.locator('[data-icon-xray-toggle]').check();
  const guide = page.locator('.icon-part [data-xray-on][data-part="guide"]');
  const ink = await guide.evaluate((part) => getComputedStyle(part).color);
  await page.locator('.icon-xray').evaluate((box) => box.setAttribute('data-stacked', ''));
  const corner = page.locator('.icon-part:first-child svg > g:not([data-part]) [data-fill="solid"]');
  await expect(corner).toHaveCSS('fill', ink);
  await expect(page.locator('.icon-part [data-xray-on][data-part="near"]')).not.toHaveCSS('stroke', ink);
});

test('X-ray highlights the drawing moved by a group with no paths of its own', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/icons/?q=attachment');
  await page.locator('button.icon-cell[data-slug="attachment"]').click();
  await page.locator('.icon-xray-switch').click();
  const joint = page.locator('.icon-part [data-part="link"][data-xray-on]');
  await expect(joint).toBeVisible();
  const ink = await joint.evaluate((group) => getComputedStyle(group).color);
  await expect(joint.locator('[data-part="arch"]')).toHaveCSS('color', ink);
  await expect(joint.locator('[data-part="bridge"]')).toHaveCSS('color', ink);
});

test('paperclip catches a sheet in both styles and goes back to one wire', async ({ page }) => {
  await page.goto('/icons/?q=paperclip');
  const cell = page.locator('button.icon-cell[data-slug="paperclip"]');
  await cell.click();
  const preview = page.locator('[data-icon-big] svg');
  await page.locator('[data-icon-plays] label').filter({ hasText: 'Loop' }).click();
  const playback = page.locator('[data-icon-playback]');
  await expect(playback).toHaveAttribute('data-running', '');
  const clock = page.locator('[data-icon-time]');
  await expect(clock).not.toContainText('0.00 /');
  await playback.click();
  await expect(playback).not.toHaveAttribute('data-running', '');
  expect(
    await preview.evaluate((svg) =>
      svg
        .getAnimations({ subtree: true })
        .filter((a) => a instanceof CSSAnimation)
        .every((a) => a.playState === 'paused'),
    ),
  ).toBe(true);
  await playback.click();
  await expect(playback).toHaveAttribute('data-running', '');
  for (const style of ['line', 'fill']) {
    if (style === 'fill') await page.locator('.icon-stage [data-icon-style][value=fill]').locator('..').click();
    await expect(preview).toHaveAttribute('data-variant', style);
    const poses = await preview.evaluate((svg) => {
      const tracks = svg.getAnimations({ subtree: true }).filter((track) => track instanceof CSSAnimation);
      // Each track held at a set point of its loop, a still frame rather than a wait.
      const pose = (progress: number) => {
        for (const track of tracks) {
          track.pause();
          track.currentTime = progress * Number(track.effect?.getTiming().duration);
        }
        const read = (name: string) => getComputedStyle(svg.querySelector(`[data-part="${name}"]`) as SVGElement);
        return [read('paper').opacity, read('writing').opacity, read('outer').transform];
      };
      return { start: pose(0), caught: pose(0.57), end: pose(0.9999) };
    });
    expect(poses.start.slice(0, 2)).toEqual(['0', '0']);
    expect(poses.caught.slice(0, 2)).toEqual(['1', '1']);
    expect(poses.caught[2]).not.toEqual(poses.start[2]);
    expect(poses.end.slice(0, 2)).toEqual(['0', '0']);
  }
});

test.describe('on a touch screen', () => {
  test.use({ hasTouch: true, isMobile: true, viewport: { width: 320, height: 800 } });
  test('scrubbing across the icon sheet holds the frame when speed changes', async ({ page }) => {
    await page.goto('/icons/?q=paperclip');
    await page.locator('button.icon-cell[data-slug="paperclip"]').tap();
    const dialog = page.locator('dialog[data-icon-stage]');
    const range = dialog.getByRole('slider', { name: 'Animation time' });
    await expect(dialog.locator('[data-icon-playback]')).toHaveAttribute('data-running', '');
    const box = await range.boundingBox();
    if (!box) throw new Error('The preview slider is missing');
    await page.touchscreen.tap(box.x + box.width * 0.56, box.y + box.height / 2);
    await expect(dialog.locator('[data-icon-playback]')).not.toHaveAttribute('data-running', '');
    const value = Number(await range.inputValue());
    expect(value).toBeGreaterThan(520);
    expect(value).toBeLessThan(610);
    const paper = dialog.locator('[data-icon-big] [data-part=paper]');
    await expect(paper).toHaveCSS('opacity', '1');
    const speed = dialog.getByRole('slider', { name: 'Speed' });
    await speed.press('ArrowRight');
    await expect(range).toHaveValue(String(value));
    await expect(paper).toHaveCSS('opacity', '1');
    expect(await dialog.evaluate((el) => el.scrollWidth - el.clientWidth)).toBe(0);
    await dialog.getByRole('button', { name: 'Play preview' }).tap();
    await expect(paper).toHaveCSS('opacity', '0');
  });
});
