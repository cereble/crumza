import { expect, type Page, test } from '@playwright/test';
import { motionEnds, openDocs, openPlayground, settle } from './page.ts';

const LABELLED = [
  '.cz-button:not([data-icon])',
  '.cz-chip',
  '.cz-chip-input-item',
  '.cz-tab',
  '.cz-menu-item',
  '.cz-segmented > label',
  '.cz-nav-item',
  '.cz-switcher',
  '.cz-toast-action',
  '.cz-badge',
  '.cz-accordion summary',
  '.cz-table-sort',
  '.cz-page:not([data-step])',
  '.cz-option',
  '.cz-select-option',
  '.cz-select-trigger',
  '.cz-command-item',
].join(', ');

interface Audit {
  borders: string[];
  shadows: string[];
  sizes: string[];
  display: string[];
  weights: string[];
  caps: string[];
  ratios: string[];
}

/** Everything drawn on the page right now, against the house rules. */
const audit = (page: Page): Promise<Audit> =>
  page.evaluate((labelled) => {
    const out: Audit = { borders: [], shadows: [], sizes: [], display: [], weights: [], caps: [], ratios: [] };
    const name = (el: Element) => `${el.tagName.toLowerCase()}.${[...el.classList].join('.')}`;
    for (const el of document.querySelectorAll('body *')) {
      const cs = getComputedStyle(el);
      if (cs.display === 'none' || cs.visibility === 'hidden' || el.closest('svg')) continue;
      for (const side of ['Top', 'Right', 'Bottom', 'Left'] as const) {
        if (cs[`border${side}Style`] !== 'none' && Number.parseFloat(cs[`border${side}Width`]) > 0) {
          out.borders.push(name(el));
          break;
        }
      }
      if (cs.boxShadow !== 'none' || cs.textShadow !== 'none' || cs.filter.includes('drop-shadow'))
        out.shadows.push(name(el));
      const text = [...el.childNodes].some((node) => node.nodeType === 3 && node.textContent?.trim());
      if (!text) continue;
      // Three sizes at the element's own density: its text, its small and the one display size.
      const textSize = cs.getPropertyValue('--cz-text').trim();
      const smallSize = cs.getPropertyValue('--cz-small').trim();
      if (cs.fontSize === cs.getPropertyValue('--cz-display').trim()) out.display.push(name(el));
      else if (cs.fontSize !== textSize && cs.fontSize !== smallSize) out.sizes.push(`${name(el)} ${cs.fontSize}`);
      if (cs.fontWeight !== '400') out.weights.push(`${name(el)} ${cs.fontWeight}`);
      if (cs.textTransform !== 'none' || (cs.letterSpacing !== 'normal' && cs.letterSpacing !== '0px'))
        out.caps.push(name(el));
    }
    for (const el of document.querySelectorAll<HTMLElement>(labelled)) {
      const height = el.offsetHeight;
      if (!height || getComputedStyle(el).display === 'none') continue;
      // In a folded side nav an item is a square of its icon alone, and icon-only controls are exempt.
      if (el.closest('.cz-app[data-cz-sidenav="rail"]:not([data-cz-peek]) > .cz-sidenav')) continue;
      const cs = getComputedStyle(el);
      let labelHeight = Number.parseFloat(cs.lineHeight);
      if (el.matches('.cz-accordion summary')) {
        // A question can wrap. Count distinct text lines, excluding the generated chevron.
        const range = document.createRange();
        range.selectNodeContents(el);
        const lines = new Set([...range.getClientRects()].map((rect) => rect.top));
        labelHeight *= Math.max(1, lines.size);
      }
      const ratio = Number.parseFloat(cs.paddingInlineStart) / ((height - labelHeight) / 2);
      // Crumza's rule: the sides are twice the space above and below the label.
      if (Math.abs(ratio - 2) > 0.05) out.ratios.push(`${name(el)} ${ratio.toFixed(2)}`);
    }
    return out;
  }, LABELLED);

const clean = (found: Audit): Record<string, string[]> => {
  const rest = {
    ...found,
    display: found.display.filter((el) => !el.includes('cz-stat-value')),
  };
  return Object.fromEntries(Object.entries(rest).filter(([, list]) => list.length > 0));
};

test('every surface and overlay keeps the house rules', async ({ page }) => {
  await openDocs(page);
  // The spacing rule is read off every labelled control, so a selector that found none would check nothing.
  expect(await page.locator(LABELLED).count()).toBeGreaterThan(100);
  const seen: Record<string, string[]>[] = [clean(await audit(page))];
  // Each overlay is read once it has opened all the way, and the next opens once it has gone.
  const check = async (open: () => Promise<void>, close: () => Promise<void>) => {
    await open();
    await settle(page);
    seen.push(clean(await audit(page)));
    await close();
    await settle(page);
  };
  const pressEscape = () => page.keyboard.press('Escape');
  await check(() => page.click('[popovertarget="menu-actions"]'), pressEscape);
  await check(() => page.click('[commandfor="delete-dialog"] >> nth=0'), pressEscape);
  await check(() => page.click('[commandfor="sheet-bottom"]'), pressEscape);
  await check(() => page.click('[commandfor="command"]'), pressEscape);
  await check(() => page.fill('#city-input', 'pu'), pressEscape);
  await check(() => page.click('[data-cz-contextmenu]', { button: 'right' }), pressEscape);
  await check(
    async () => {
      await page.hover('[data-cz-hovercard]');
      await expect(page.locator('#card-asha')).toBeVisible();
    },
    () => page.mouse.move(5, 5),
  );
  await check(
    () => page.click('#toast-three'),
    async () => {},
  );
  const problems = Object.assign({}, ...seen);
  expect(problems).toEqual({});
});

test('the app shell keeps the house rules folded, peeking and on a phone', async ({ page }) => {
  await page.addInitScript(() => {
    localStorage.setItem('cz-docs-sidenav', 'rail');
    localStorage.setItem('cz-demo-sidenav', 'rail');
  });
  await openDocs(page);
  await page.locator('#app-shell').scrollIntoViewIfNeeded();
  const seen: Record<string, string[]>[] = [clean(await audit(page))];
  // hover() scrolls the rail into view and checks it is what lies under the pointer, whatever the fonts make of the page.
  await page.locator('#shell-demo > .cz-sidenav').hover({ position: { x: 32, y: 150 } });
  await expect(page.locator('#shell-demo')).toHaveAttribute('data-cz-peek', '');
  await settle(page);
  seen.push(clean(await audit(page)));
  await page.setViewportSize({ width: 390, height: 844 });
  await settle(page);
  seen.push(clean(await audit(page)));
  expect(Object.assign({}, ...seen)).toEqual({});
});

test('wrapped accordion questions keep the label spacing at both densities', async ({ page }) => {
  await openDocs(page);
  for (const density of ['desktop', 'comfortable']) {
    const wrapped = await page.locator('#accordion .cz-accordion').evaluate((root, density) => {
      root.dataset.czDensity = density;
      root.style.maxWidth = '20ch';
      const label = root.querySelector('summary');
      return !!label && label.offsetHeight > Number.parseFloat(getComputedStyle(label).getPropertyValue('--cz-h-lg'));
    }, density);
    expect(wrapped).toBe(true);
    expect((await audit(page)).ratios).toEqual([]);
  }
});

test('every Tab stop shows focus without a ring', async ({ page }) => {
  test.setTimeout(300_000);
  await openDocs(page);
  const invisible: string[] = [];
  // Walk until focus comes back to a stop it has shown, so a longer page is never cut short.
  let wrapped = false;
  for (let i = 0; i < 600 && !wrapped; i++) {
    await page.keyboard.press('Tab');
    const result = await page.evaluate(async () => {
      // Let a busy page finish the focus change (scrolling, plates, tooltips) before reading it.
      await new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve)));
      const el = document.activeElement;
      if (!(el instanceof HTMLElement) || el === document.body) return null;
      if (el.dataset.czTabStop !== undefined) return { wrapped: true };
      el.dataset.czTabStop = '';
      // A slider shows focus on its thumb, a pseudo-element computed styles cannot read.
      if (el.matches('.cz-slider')) return null;
      const root = document.documentElement;
      root.dataset.czInstant = '';
      // Some controls show focus on what stands for them: a segment's label, a number, composer or chip input box, a
      // code cell.
      const stand = el.matches('.cz-chip-input > input')
        ? el.parentElement
        : el.closest<HTMLElement>('.cz-segmented label, .cz-number, .cz-composer, .cz-code');
      const target = stand?.matches('.cz-code')
        ? (stand.querySelector<HTMLElement>('[data-active]') ?? stand)
        : (stand ?? el);
      const box = target.getBoundingClientRect();
      const cx = box.left + box.width / 2;
      const cy = box.top + box.height / 2;
      const props = ['backgroundColor', 'color', 'scale', 'translate', 'rotate', 'backgroundSize', 'opacity'] as const;
      // What shows, the control's own look and any plate under it, with focus and without.
      const read = (): string => {
        const own = props.map((p) => getComputedStyle(target)[p]).join('|');
        const plates = [...document.querySelectorAll('.cz-glide[data-shown]')]
          .filter((plate) => {
            const r = plate.getBoundingClientRect();
            return cx > r.left && cx < r.right && cy > r.top && cy < r.bottom;
          })
          .map((plate) => getComputedStyle(plate).backgroundColor);
        return `${own}|${plates.join(',')}`;
      };
      const style = getComputedStyle(target);
      const ring = style.outlineStyle !== 'none' && Number.parseFloat(style.outlineWidth) > 0;
      const focused = read();
      el.blur();
      const blurred = read();
      el.focus({ focusVisible: true } as FocusOptions);
      delete root.dataset.czInstant;
      const label = (target.getAttribute('aria-label') ?? target.textContent ?? '').trim().slice(0, 32);
      return {
        name: `${target.tagName.toLowerCase()}.${target.className} "${label}"`,
        ring,
        same: focused === blurred,
        focused,
      };
    });
    if (result && 'wrapped' in result) {
      wrapped = true;
      continue;
    }
    // A failure names the control and what it showed, focused and not, in the same words.
    if (result?.ring) invisible.push(`${result.name}: draws a ring`);
    else if (result?.same) invisible.push(`${result.name}: looks the same either way (${result.focused})`);
  }
  expect(wrapped, 'Tab came back to the first stop, so every stop was checked').toBe(true);
  expect([...new Set(invisible)]).toEqual([]);
});

// The parts whose focus sits on a thumb or a light, which the walk above cannot read, checked as they look with motion
// on and with it off: focus must never be a scale alone, which reduced motion takes away.
for (const motion of ['no-preference', 'reduce'] as const) {
  test(`thumbs and window lights look different focused than at rest, motion ${motion}`, async ({ page }) => {
    await page.emulateMedia({ reducedMotion: motion });
    await openDocs(page);
    // A slider's thumb is a pseudo-element computed styles cannot read: its picture is compared, in the neutral tone
    // too, where the focus colour is the ink the thumb rests in.
    const wrap = page.locator('.cz-slider-wrap:has(#volume-input)');
    const slider = page.locator('#volume-input');
    for (const tone of ['primary', 'neutral']) {
      await wrap.evaluate((element, value) => element.setAttribute('data-tone', value), tone);
      await slider.evaluate((element) => (element as HTMLElement).blur());
      const resting = await slider.screenshot({ animations: 'disabled' });
      await slider.evaluate((element) => (element as HTMLElement).focus({ focusVisible: true } as FocusOptions));
      expect(await slider.evaluate((element) => element.matches(':focus-visible'))).toBe(true);
      const focused = await slider.screenshot({ animations: 'disabled' });
      expect(focused.equals(resting), `the ${tone} slider's thumb shows focus`).toBe(false);
    }

    await page.addInitScript(() => localStorage.clear());
    await openPlayground(page, 'design');
    await page.click('.cz-color-field');
    const picker = page.locator('#design-fill .cz-color');
    await expect(picker).toBeVisible();
    for (const tone of ['primary', 'neutral']) {
      const looks = await picker.evaluate(async (element, value) => {
        element.setAttribute('data-tone', value);
        const frame = (): Promise<void> => new Promise((resolve) => requestAnimationFrame(() => resolve()));
        const out: string[] = [];
        for (const part of element.querySelectorAll<HTMLElement>('.cz-color-area, .cz-color-bar')) {
          const thumb = part.querySelector('.cz-color-thumb') as HTMLElement;
          const read = (): string => getComputedStyle(thumb).backgroundImage;
          part.blur();
          await frame();
          const resting = read();
          part.focus({ focusVisible: true } as FocusOptions);
          await frame();
          const focused = part.matches(':focus-visible') ? read() : 'not focus-visible';
          if (focused === resting) out.push(`${part.className} ${part.dataset.channel ?? ''}`);
        }
        return out;
      }, tone);
      expect(looks, `${tone}: thumbs that look the same focused`).toEqual([]);
    }

    // The window lights, with the pointer away from them: only the focused one changes, and its own mark shows.
    await page.keyboard.press('Escape');
    await page.mouse.move(700, 600);
    const controls = page.locator('#design .cz-titlebar .cz-window-controls');
    await motionEnds(controls);
    const look = (): Promise<{ looks: string[]; actions: string[] }> =>
      controls.evaluate((element) => {
        const buttons = [...element.querySelectorAll<HTMLElement>('.cz-window-button')];
        return {
          looks: buttons.map(
            (button) => `${getComputedStyle(button).backgroundColor} ${getComputedStyle(button, '::before').opacity}`,
          ),
          actions: buttons.map((button) => button.dataset.action ?? ''),
        };
      });
    const resting = await look();
    await controls
      .locator('[data-action="minimize"]')
      .evaluate((button) => (button as HTMLElement).focus({ focusVisible: true } as FocusOptions));
    await motionEnds(controls);
    const focused = await look();
    const lights = { resting: resting.looks, focused: focused.looks, actions: focused.actions };
    const at = lights.actions.indexOf('minimize');
    lights.actions.forEach((action, i) => {
      if (i === at) expect(lights.focused[i], 'the focused light').not.toBe(lights.resting[i]);
      else expect(lights.focused[i], `${action} keeps its resting look`).toBe(lights.resting[i]);
    });
    expect(lights.focused[at]?.endsWith(' 1'), 'its mark shows').toBe(true);
  });
}

test('text reads on every surface it sits on, in both modes', async ({ page }) => {
  for (const mode of ['light', 'dark'] as const) {
    await openDocs(page, mode);
    const failing = await page.evaluate(() => {
      // Resolves a colour role to sRGB by painting it, then measures WCAG contrast.
      const probe = document.createElement('div');
      document.body.append(probe);
      const rgb = (color: string): number[] => {
        probe.style.color = color;
        const canvas = document.createElement('canvas');
        canvas.width = canvas.height = 1;
        const context = canvas.getContext('2d', { willReadFrequently: true });
        if (!context) return [0, 0, 0];
        context.fillStyle = getComputedStyle(probe).color;
        context.fillRect(0, 0, 1, 1);
        return [...context.getImageData(0, 0, 1, 1).data].slice(0, 3);
      };
      const luminance = (c: number[]): number => {
        const [r = 0, g = 0, b = 0] = c.map((v) => {
          const x = v / 255;
          return x <= 0.04045 ? x / 12.92 : ((x + 0.055) / 1.055) ** 2.4;
        });
        return 0.2126 * r + 0.7152 * g + 0.0722 * b;
      };
      const ratio = (a: string, b: string): number => {
        const [x, y] = [luminance(rgb(a)), luminance(rgb(b))];
        return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05);
      };
      const out: string[] = [];
      const measured: string[] = [];
      const surfaces: [string, string][] = [
        ['page', 'body'],
        ['card', '.cz-card'],
        ['popover', '.cz-popover'],
        ['dialog', '.cz-dialog'],
      ];
      for (const [name, selector] of surfaces) {
        const host = document.querySelector(selector);
        if (!host) continue;
        measured.push(name);
        probe.remove();
        host.append(probe);
        const value = (role: string): string => getComputedStyle(probe).getPropertyValue(role).trim();
        const page = name === 'page' ? value('--cz-page') : getComputedStyle(host).backgroundColor;
        const pairs: [string, string, string][] = [
          ['ink-2', value('--cz-ink-2'), page],
          ['placeholder on field', value('--cz-placeholder'), value('--cz-field')],
          ['placeholder on field hover', value('--cz-placeholder'), value('--cz-field-hover')],
        ];
        for (const [label, fg, bg] of pairs) {
          const r = ratio(fg, bg);
          if (r < 4.5) out.push(`${name}: ${label} ${r.toFixed(2)}`);
        }
      }
      probe.remove();
      return { out, measured };
    });
    expect(failing.measured, `${mode}: every surface was measured`).toEqual(['page', 'card', 'popover', 'dialog']);
    expect(failing.out, mode).toEqual([]);
  }
});

test('a nested mode keeps the tone around it', async ({ page }) => {
  await openDocs(page);
  const colours = await page.evaluate(() => {
    const fixture = document.createElement('div');
    fixture.innerHTML =
      '<button class="cz-button" id="plain-danger" data-tone="danger">A</button>' +
      '<div data-tone="danger"><div data-mode="light"><button class="cz-button" id="nested-danger">B</button></div></div>';
    document.body.append(fixture);
    const bg = (id: string): string => getComputedStyle(document.getElementById(id) as Element).backgroundColor;
    const result = [bg('plain-danger'), bg('nested-danger')];
    fixture.remove();
    return result;
  });
  expect(colours[1]).toBe(colours[0]);
});

test('right to left: controls, fields and toasts mirror', async ({ page }) => {
  await openDocs(page);
  await page.evaluate(() => {
    document.documentElement.dir = 'rtl';
  });
  // The switch thumbs spring to their mirrored places; wait for them to land.
  const checkedThumb = () =>
    page.evaluate(() => {
      const input = [...document.querySelectorAll<HTMLInputElement>('.cz-switch > input')].find((s) => s.checked);
      return input ? getComputedStyle(input, '::after').translate : '';
    });
  await expect.poll(checkedThumb, { timeout: 3000 }).toContain('-14px');
  const mirrored = await page.evaluate(() => {
    const box = (el: Element | null | undefined) => el?.getBoundingClientRect();
    const switches = [...document.querySelectorAll<HTMLInputElement>('.cz-switch > input')];
    const thumb = (on: boolean) => {
      const input = switches.find((s) => s.checked === on);
      return input ? getComputedStyle(input, '::after') : null;
    };
    const group = document.querySelector('.cz-input-group');
    const icon = box(group?.querySelector(':scope > svg'));
    const input = box(group?.querySelector('.cz-input'));
    const toaster = box(document.querySelector('.cz-toaster'));
    return {
      thumbStartsRight: thumb(false)?.right,
      iconOnRight: !!icon && !!input && icon.right > input.right - 40,
      toasterOnLeft: !!toaster && toaster.right < innerWidth / 2,
    };
  });
  expect(mirrored.thumbStartsRight).toBe('2px');
  expect(mirrored.iconOnRight).toBe(true);
  expect(mirrored.toasterOnLeft).toBe(true);
});

test('forced colours: focus rings, edges and checked states show', async ({ page, browserName }) => {
  test.skip(browserName !== 'chromium', 'forced colours can only be emulated in Chromium');
  await page.emulateMedia({ forcedColors: 'active' });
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

test('nothing on a phone scrolls sideways', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await openDocs(page);
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(390);
});
