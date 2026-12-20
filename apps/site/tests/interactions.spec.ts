import { readFile } from 'node:fs/promises';
import { expect, test } from '@playwright/test';
import { desktopParts } from '../src/desktop-parts.ts';
import { COMPONENTS } from '../src/docs/components/index.ts';
import { ICONS } from '../src/docs/icons/index.ts';
import { renderPrint } from '../src/prints.ts';
import { watchConsole } from './site-pages.ts';

test.beforeEach(({ page }) => watchConsole(page));

// Every component the docs list, the desktop parts among them, has one tile in the gallery.
const GALLERY = COMPONENTS.length;

test('a component filter survives navigation and can be cleared from an empty result', async ({ page }) => {
  await page.goto('/docs/components/');
  const query = page.getByRole('searchbox');
  const tiles = page.locator('[data-item]:visible');
  const all = await tiles.count();
  await page.locator('[data-filter="forms"]').click();
  await query.fill('slider');
  await expect(tiles).toHaveCount(1);
  await page.reload();
  await expect(tiles).toHaveAttribute('data-item', 'slider');
  await expect(page.locator('[data-filter="forms"]')).toHaveAttribute('aria-pressed', 'true');
  await query.fill('unknown component');
  await page.locator('[data-reset-filter]').click();
  await expect(query).toBeFocused();
  await expect(tiles).toHaveCount(all);
  await expect(page).toHaveURL('/docs/components/');
});

test('search opens from the homepage and Enter visits the selected page', async ({ page }) => {
  await page.goto('/');
  await page.keyboard.press('Control+k');
  const input = page.locator('#docs-search input');
  await expect(input).toBeFocused();
  await input.fill('combobox');
  const active = page.locator('#docs-search [aria-selected="true"]');
  await expect(active).toHaveAttribute('data-value', '/docs/components/combobox/');
  await input.press('Enter');
  await expect(page).toHaveURL('/docs/components/combobox/');
});

test('preview overrides are local and the code language follows you', async ({ page }) => {
  await page.emulateMedia({ colorScheme: 'light', reducedMotion: 'reduce' });
  await page.goto('/docs/components/button/');
  const frame = page.locator('.docs-frame').first();
  const preview = frame.locator('.docs-preview');
  await expect(preview).toHaveAttribute('data-cz-density', 'comfortable');
  await frame.getByText('Desktop', { exact: true }).click();
  await expect(preview).toHaveAttribute('data-cz-density', 'desktop');
  await expect(page.locator('.docs-preview').nth(1)).toHaveAttribute('data-cz-density', 'comfortable');
  await frame.locator('[data-invert]').click();
  await expect(preview).toHaveAttribute('data-mode', 'dark');
  await page.locator('.site-bar .cz-theme-toggle').click();
  await expect(preview).toHaveAttribute('data-mode', 'light');
  await expect(frame.locator('.docs-code-panel[data-framework="html"]')).toBeVisible();
  await frame.getByText('React', { exact: true }).click();
  await expect(frame.locator('.docs-code-panel[data-framework="react"]')).toBeVisible();
  await frame.locator('[data-expand]').click();
  await expect(frame.locator('.docs-code-panel[data-framework="react"]')).toBeHidden();
  await page.goto('/docs/components/slider/');
  await expect(frame.locator('.docs-code-panel[data-framework="react"]')).toBeVisible();
  await frame.getByText('HTML', { exact: true }).click();
  await page.reload();
  await expect(frame.locator('.docs-code-panel[data-framework="html"]')).toBeVisible();
});

test('a saved theme is applied to the live page, copied command and local CSS download', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/');
  await page.locator('.brand-studio [data-look="grape"]').click();
  await page.locator('.brand-studio').getByText('Sharp', { exact: true }).click();
  await page.reload();
  await expect(page.locator('html')).toHaveAttribute('data-cz-corners', 'sharp');
  await expect(page.locator('[data-theme-code] code')).toContainText('#8343ee');
  const download = page.waitForEvent('download');
  await page.locator('[data-export]').click();
  const file = await download;
  const theme = await readFile(await file.path(), 'utf8');
  expect(theme).toContain('--cz-brand-primary: #8343ee');
  expect(theme).toContain('--cz-brand-paper-dark:');
  expect(theme).toContain('data-cz-corners="sharp"');
});

test('turning motion off is remembered and the playground stays usable', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'no-preference' });
  await page.goto('/');
  await page.locator('[popovertarget=site-look]').click();
  await page.locator('#site-look .cz-switch').click();
  await expect(page.locator('html')).toHaveAttribute('data-motion', 'reduce');
  await page.reload();
  await expect(page.locator('html')).toHaveAttribute('data-motion', 'reduce');
  await expect(page.locator('[data-play]')).toBeHidden();
  const slider = page.getByRole('slider', { name: 'Amplitude' });
  await slider.press('End');
  await expect(page.locator('.waveform output')).toHaveText('100%');
  await page.locator('[data-sample="segmented"]').getByText('List', { exact: true }).click();
  await expect(page.locator('[data-layout-choice]')).toHaveAttribute('data-layout-choice', 'list');
});

test('a tour scene is reachable with reduced motion and arrow controls track the scroll position', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/showcase/');
  const scenes = page.locator('[data-scene]');
  const index = await page
    .locator('[data-tour-step]')
    .evaluateAll((steps) => steps.findIndex((s) => s.id === 'design'));
  await scenes.selectOption(String(index));
  await expect(page.locator('[data-tour-step="design"] .tour-card')).toBeInViewport();
  await page.locator('[data-next]').click();
  await expect(scenes).toHaveValue(String(index + 1));
  await expect(page.locator('[data-tour-step="sheets"] .tour-card')).toBeInViewport();
  await page.locator('[data-prev]').click();
  await expect(scenes).toHaveValue(String(index));
});

test('the scene picker follows a deep link to the last example on a tall screen', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.setViewportSize({ width: 1600, height: 1440 });
  await page.goto('/showcase/#terminal');
  const scenes = page.locator('[data-scene]');
  const last = (await scenes.locator('option').count()) - 1;
  await expect(page.locator('[data-next]')).toBeDisabled();
  await expect(scenes).toHaveValue(String(last));
  await page.locator('[data-prev]').press('Enter');
  await expect(page).toHaveURL('/showcase/#sheets');
  await expect(scenes).toHaveValue(String(last - 1));
  await scenes.selectOption('0');
  await expect(page.locator('[data-workspaces]')).toBeInViewport();
  await expect(page.locator('[data-prev]')).toBeDisabled();
});

test('without WebGL the instrument has a rendered poster and hides its unavailable controls', async ({ page }) => {
  await page.addInitScript(() => {
    const canvas = HTMLCanvasElement.prototype;
    canvas.getContext = new Proxy(canvas.getContext, {
      apply(getContext, element, args) {
        return args[0] === 'webgl2' ? null : Reflect.apply(getContext, element, args);
      },
    });
  });
  await page.goto('/');
  const poster = page.locator('.sculpture img');
  await expect(poster).toBeVisible();
  expect(await poster.evaluate((img: HTMLImageElement) => img.naturalWidth)).toBeGreaterThan(0);
  await expect(page.locator('[data-instrument]')).toBeHidden();
});

test('the icon field narrows to a search, opens an icon on its stage and gives the focus back', async ({ page }) => {
  await page.goto('/icons/');
  const icons = page.getByRole('group', { name: 'Icons' }).getByRole('button');
  await expect(icons).toHaveCount(ICONS.length);
  // An icon is found by its name, its tags and its designs' names, and the search lives in the address.
  const found = ICONS.filter((doc) =>
    [doc.name, ...doc.tags, ...doc.designs.map((design) => design.label)].join(' ').toLowerCase().includes('arrow'),
  );
  const search = page.getByRole('searchbox', { name: 'Search icons' });
  await search.fill('arrow');
  await expect(icons).toHaveCount(found.length);
  await page.reload();
  await expect(search).toHaveValue('arrow');
  await expect(icons).toHaveCount(found.length);
  // The field is one tab stop that the arrows move; Enter opens the focused icon, and Escape hands the focus back.
  const chosen = found[1];
  if (!chosen) throw new Error('The search needs two icons');
  await icons.first().focus();
  await page.keyboard.press('ArrowRight');
  const icon = icons.nth(1);
  await expect(icon).toBeFocused();
  await page.keyboard.press('Enter');
  const stage = page.getByRole('dialog', { name: chosen.name });
  await expect(stage).toBeVisible();
  await expect(stage.locator('.cz-copy code')).toHaveText(`npx crumza add icon-${chosen.slug}`);
  await page.keyboard.press('Escape');
  await expect(stage).toBeHidden();
  await expect(icon).toBeFocused();
});

test('a desktop tile opens its docs, which lead to its app, where selecting a component switches the running demo', async ({
  page,
}) => {
  await page.goto('/docs/components/#desktop');
  // The Desktop filter shows the desktop parts alone, each once, wherever its own group is.
  await expect(page.locator('[data-item]:visible')).toHaveCount(desktopParts.length);
  await page.locator('[data-item="scrub"]').click();
  await expect(page).toHaveURL('/docs/components/scrub/');
  await page.locator('.docs-section a[href="/showcase/desktop/#scrub"]').click();
  await expect(page).toHaveURL(/\/showcase\/desktop\/#scrub$/);
  const demo = page.frameLocator('[data-frame]');
  const width = demo.locator('#design-w');
  await width.fill('240/2');
  await width.press('Enter');
  await expect(width).toHaveValue('120');
  await page.locator('.desk-select select').selectOption('spreadsheet');
  await expect(page.locator('.desk-tools code')).toHaveText('npx crumza add spreadsheet');
  await expect(demo.locator('.cz-spreadsheet')).toBeVisible();
  await page.goBack();
  await expect(page.locator('.desk-select select')).toHaveValue('scrub');
  await expect(width).toBeVisible();
});

test('the filter shares a moving plate and a single keyboard stop in both directions', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'no-preference' });
  await page.goto('/docs/components/');
  const strip = page.locator('.catalog-filters');
  const plate = strip.locator('.cz-glide');
  await expect(plate).toHaveCount(1);
  const selected = strip.locator('[aria-pressed=true]');
  await expect(strip.locator('button[tabindex="0"]')).toHaveCount(1);
  const start = await plate.boundingBox();
  await strip.locator('[data-filter="forms"]').click();
  await expect
    .poll(async () => Math.abs(((await plate.boundingBox())?.x ?? 0) - ((await selected.boundingBox())?.x ?? 0)))
    .toBeLessThan(1);
  expect((await plate.boundingBox())?.x).toBeGreaterThan(start?.x ?? 0);
  await selected.focus();
  await page.keyboard.press('End');
  await expect(selected).toHaveAttribute('data-filter', 'desktop');
  await expect(selected).toBeFocused();
  await page.keyboard.press('ArrowRight');
  await expect(selected).toHaveAttribute('data-filter', 'all');
  await strip.evaluate((element) => element.setAttribute('dir', 'rtl'));
  await page.keyboard.press('ArrowRight');
  await expect(selected).toHaveAttribute('data-filter', 'desktop');
  await page.keyboard.press('Home');
  await expect(selected).toHaveAttribute('data-filter', 'all');
  await expect(page.locator('[data-item]:visible')).toHaveCount(GALLERY);
});
test('gallery links serve the full documentation with scripting disabled', async ({ browser, baseURL }) => {
  if (!baseURL) throw new Error('Playwright needs the local site URL');
  const page = await browser.newPage({ javaScriptEnabled: false, baseURL });
  watchConsole(page);
  try {
    await page.goto('/docs/components/');
    await expect(page.locator('a[data-item][href]')).toHaveCount(GALLERY);
    // A control only a script can work is not shown: the gallery's filters and search, the bar's search and theme.
    await expect(page.locator('.catalog-tools')).toBeHidden();
    await expect(page.locator('.site-bar .cz-theme-toggle')).toBeHidden();
    const link = page.locator('a[data-item="switch"]');
    await expect(link.locator('button,input,[tabindex]')).toHaveCount(0);
    await link.click();
    await expect(page).toHaveURL('/docs/components/switch/');
    await expect(page.locator('h1')).toHaveText('Switch');
    await expect(page.locator('.docs-preview .cz-switch').first()).toBeVisible();
    // Every example shows its code, the ones a script would fold too, and no preview tools.
    const sources = page.locator('.preview-source');
    expect(await sources.count()).toBeGreaterThan(1);
    await expect(sources.nth(1).locator('.docs-pre').first()).toBeVisible();
    await expect(page.locator('.preview-tools').first()).toBeHidden();
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
      'href',
      'https://crumza.com/docs/components/switch/',
    );
    // The print studio keeps its print and its download, without the editing controls.
    await page.goto('/');
    await expect(page.locator('.layout-preview [data-current] img')).toBeVisible();
    await expect(page.locator('[data-print-save]')).toBeVisible();
    for (const control of ['.print-sliders', '.print-roll', '[data-reset-print]'])
      await expect(page.locator(control), control).toBeHidden();
  } finally {
    await page.close();
  }
});
test('the showcase app choice carries through to the working playground', async ({ page }) => {
  await page.goto('/showcase/');
  const picker = page.locator('[data-workspaces]');
  await picker.locator('button[value="sheets"]').click();
  await expect(page.locator('[data-screen-id="sheets"]')).not.toHaveAttribute('data-away', '');
  await page.locator('[data-open-app]').click();
  await expect(page).toHaveURL('/showcase/desktop/#spreadsheet');
  await expect(picker.locator('[aria-pressed=true]')).toHaveAttribute('value', 'sheets');
  // A native navigation holds the previous screen above the iframe until
  // the browser finishes presenting it. Wait for the actual hit target.
  await expect(page.locator('html')).not.toHaveAttribute('data-cz-page', /.+/);
  const app = page.frameLocator('[data-frame]');
  const grid = app.locator('.sx-grid');
  const first = grid.locator('tbody td').first();
  await expect(first).toHaveText('Client');
  await app.locator('.sx-sheets .cz-doctab').nth(2).click();
  await expect(first).toHaveText('Invoice status');
  await app.locator('[data-new-sheet]').click();
  await expect(first).toHaveText('');
  await first.dblclick();
  await page.keyboard.type('Budget');
  await page.keyboard.press('Enter');
  await app.locator('.sx-sheets .cz-doctab').first().click();
  await expect(first).toHaveText('Client');
  await app.locator('.sx-sheets .cz-doctab').last().click();
  await expect(first).toHaveText('Budget');
});

test('a gallery preview travels to its real page and keyboard navigation lands immediately', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'no-preference' });
  await page.addInitScript(() => {
    window.addEventListener('pagereveal', (event) => {
      const view = event.viewTransition;
      // Marked as soon as a page reveals, so no check below can pass before the new page is in.
      document.documentElement.dataset.reveal = view ? 'transition' : 'none';
      if (!view) return;
      void view.ready.then(
        () => {
          const root = document.documentElement;
          if (root.dataset.czPage && document.querySelector('.docs-preview[data-cz-shared]')) {
            root.dataset.observedPreview = root.dataset.czPage;
          }
        },
        () => {},
      );
    });
  });
  await page.goto('/docs/components/');
  await page.locator('[data-item="button"]').click();
  await expect(page.locator('html')).toHaveAttribute('data-reveal', 'transition');
  await expect(page.locator('html')).toHaveAttribute('data-observed-preview', 'forward');
  await expect(page.locator('html')).not.toHaveAttribute('data-cz-page', /.+/);
  await page.goto('/docs/components/');
  await page.locator('[data-item="switch"]').press('Enter');
  await expect(page).toHaveURL('/docs/components/switch/');
  // A key press skips the transition: the new page reveals with none at all.
  await expect(page.locator('html')).toHaveAttribute('data-reveal', 'none');
  await expect(page.locator('html')).not.toHaveAttribute('data-observed-preview', /.+/);
});

test('editor panel tabs have one plate, live panels and roving focus', async ({ page }) => {
  await page.goto('/showcase/desktop/#doc-tabs');
  const app = page.frameLocator('[data-frame]');
  const strip = app.getByRole('tablist', { name: 'Panel' });
  await expect(strip.locator('.cz-glide')).toHaveCount(1);
  await strip.getByRole('tab', { name: 'Problems' }).click();
  await expect(app.getByRole('tabpanel', { name: 'Problems' })).toBeVisible();
  await strip.getByRole('tab', { name: 'Problems' }).press('ArrowRight');
  await expect(strip.getByRole('tab', { name: 'Output' })).toBeFocused();
  await expect(app.getByRole('tabpanel', { name: 'Output' })).toBeVisible();
});
test('inbox filters remove non-matches, update the reader and handle an empty result', async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 800 });
  await page.goto('/showcase/#phone');
  const mail = page.locator('.mail');
  const rows = mail.locator('.mail-row:visible');
  // The counts come from the sample messages themselves, so editing them changes no test.
  const total = await mail.locator('.mail-row').count();
  const flagged = await mail.locator('.mail-row[data-flagged]').count();
  expect(flagged).toBeGreaterThan(0);
  expect(total).toBeGreaterThan(flagged);
  await mail.getByText('Flagged', { exact: true }).click();
  await expect(rows).toHaveCount(flagged);
  await expect(rows.first()).toHaveAttribute('data-flagged', '');
  const selected = mail.locator('.letter:visible');
  await expect(selected).toHaveCount(1);
  // Unflagging the open message takes it off the list and opens the next, until none is left.
  for (let left = flagged - 1; left >= 0; left--) {
    await selected.locator('[data-flag]').click();
    await expect(rows).toHaveCount(left);
    if (left) await expect(rows.first()).toHaveAttribute('aria-pressed', 'true');
  }
  await expect(selected).toHaveCount(0);
  await mail.getByText('All', { exact: true }).click();
  await expect(rows).toHaveCount(total);
  // Searching for the first sender keeps every message that mentions them and reads theirs.
  const sender = (await mail.locator('.mail-row strong').first().textContent())?.split(' ')[0] ?? '';
  const mentions = await mail.locator('.mail-row', { hasText: sender }).count();
  await mail.getByRole('button', { name: 'Search messages' }).click();
  await mail.getByRole('searchbox').fill(sender.toLowerCase());
  await expect(rows).toHaveCount(mentions);
  await expect(selected).toContainText(sender);
  await page.setViewportSize({ width: 390, height: 844 });
  await rows.first().click();
  await expect(selected).toBeVisible();
  await mail.locator('.mail-back').click();
  await expect(rows.first()).toBeFocused();
});

test('a live app keeps its selection when changing apps and the slide rail follows the viewport', async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 800 });
  await page.goto('/showcase/');
  const rail = page.locator('#b-slides-list');
  const current = rail.locator('[aria-selected=true]');
  await rail.locator('[role=option]').nth(1).click();
  await expect(current).toHaveAttribute('aria-label', /Slide 2/);
  const strip = page.locator('[data-workspaces]');
  await strip.locator('[value=editor]').click();
  await expect(rail).toBeHidden();
  await strip.locator('[value=slides]').click();
  await expect(current).toHaveAttribute('aria-label', /Slide 2/);
  await page.setViewportSize({ width: 390, height: 844 });
  await expect(rail).toHaveAttribute('aria-orientation', 'horizontal');
  await current.press('ArrowRight');
  await expect(current).toHaveAttribute('aria-label', /Slide 3/);
  await page.setViewportSize({ width: 1280, height: 800 });
  await expect(rail).toHaveAttribute('aria-orientation', 'vertical');
  await current.press('ArrowUp');
  await expect(current).toHaveAttribute('aria-label', /Slide 2/);
});
test('Present uses the edited deck, then returns to the selected slide', async ({ page }) => {
  await page.goto('/showcase/');
  const app = page.locator('#b-slides');
  const slides = app.locator('.sl-thumb');
  const input = app.getByRole('textbox', { name: 'Slide title' });
  await input.fill('Team update');
  await app.locator('[data-slide-tone="brand"]').click();
  await app.locator('[data-present]').click();
  const presentation = app.getByRole('dialog');
  await expect(presentation.locator('.sl-title')).toHaveText('Team update');
  await expect(presentation.locator('.sl-slide')).toHaveAttribute('data-tone', 'brand');
  await page.keyboard.press('ArrowRight');
  await expect(presentation.locator('.sl-title')).toHaveText(
    (await slides.nth(1).locator('.sl-title').textContent()) ?? '',
  );
  await page.keyboard.press('Escape');
  await expect(presentation).toBeHidden();
  await expect(slides.first()).toHaveAttribute('aria-selected', 'true');
  await expect(input).toHaveValue('Team update');
});
test('revenue supports date ranges and keyboard inspection with reduced motion', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/#playground');
  const sales = page.locator('.sales');
  const total = sales.locator('[data-sales-total]');
  const label = sales.locator('[data-sales-label]');
  const range = sales.getByRole('slider', { name: 'Inspect revenue' });
  // The figures come from each period's own data, so editing the sample numbers changes no test.
  const series = async (period: string) =>
    ((await sales.getByText(period, { exact: true }).locator('input').getAttribute('data-values')) ?? '')
      .split(',')
      .map(Number);
  const money = (value = 0) => value.toLocaleString('en-US');
  const sum = (values: number[]) => values.reduce((all, value) => all + value, 0);
  const month = await series('30 days');
  const week = await series('7 days');
  const monthLabel = await label.textContent();
  await expect(total).toHaveText(money(sum(month)));
  await sales.getByText('7 days', { exact: true }).click();
  await expect(total).toHaveText(money(sum(week)));
  await range.press('Home');
  await expect(range).toHaveValue('0');
  await expect(total).toHaveText(money(week[0]));
  // The value a screen reader hears is the date and the amount on show.
  await expect(range).toHaveAttribute('aria-valuetext', `${await label.textContent()}, $${money(week[0])}`);
  await range.press('End');
  await expect(range).toHaveValue(String(week.length - 1));
  await expect(total).toHaveText(money(week.at(-1)));
  await sales.getByText('30 days', { exact: true }).click();
  await expect(total).toHaveText(money(sum(month)));
  await expect(label).toHaveText(monthLabel ?? '');
});

test('gallery switches layouts, previews a print and downloads the displayed SVG', async ({ page }) => {
  await page.goto('/#playground');
  const prints = page.locator('.layouts');
  await prints.getByText('Grid', { exact: true }).click();
  const item = prints.getByRole('button', { name: 'Open Solar' });
  await item.press('Enter');
  const viewer = page.locator('#print-viewer');
  await expect(viewer).toBeVisible();
  await expect(viewer.locator('img')).toHaveAttribute('src', /\/art\/solar.svg$/);
  await page.keyboard.press('ArrowRight');
  await expect(viewer.locator('img')).toHaveAttribute('src', /\/art\/iris.svg$/);
  const file = page.waitForEvent('download');
  await viewer.getByRole('link', { name: 'Download SVG' }).click();
  const download = await file;
  expect(download.suggestedFilename()).toBe('Iris.svg');
  expect(await readFile(await download.path(), 'utf8')).toContain('<svg');
  await page.keyboard.press('Escape');
  await expect(viewer).toBeHidden();
  await expect(item).toBeFocused();
  await prints.getByText('List', { exact: true }).click();
  await expect(prints.getByText('Steel.svg', { exact: true })).toBeVisible();
});

test('mobile player swipes and wraps tracks silently until Play is pressed', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/#playground');
  const player = page.getByRole('group', { name: 'Ambient player' });
  const deck = player.locator('.sound-deck');
  await deck.evaluate((el) => el.scrollIntoView({ block: 'center', behavior: 'instant' }));
  const rect = await deck.boundingBox();
  if (!rect) throw new Error('No player artwork');
  const y = rect.y + rect.height / 2;
  await page.mouse.move(rect.x + rect.width * 0.8, y);
  await page.mouse.down();
  await page.mouse.move(rect.x + rect.width * 0.2, y, { steps: 8 });
  await page.mouse.up();
  await expect(player.locator('[data-track-name]')).toHaveText('Drift');
  const previous = player.getByRole('button', { name: 'Previous track' });
  await previous.click();
  await previous.click();
  await expect(player.locator('[data-track-name]')).toHaveText('Canopy');
  await expect(player).not.toHaveAttribute('data-playing');
  await player.getByRole('button', { name: 'Play loop' }).click();
  await expect(deck.locator('path')).toHaveAttribute('d', /^M/);
  await player.getByRole('button', { name: 'Pause loop' }).click();
  await expect(player).not.toHaveAttribute('data-playing');
});
test('the print studio edits each print independently and exports the visible artwork', async ({ page }) => {
  await page.goto('/#playground');
  await page.getByRole('button', { name: 'Edit Orbit' }).click();
  const depth = page.getByRole('slider', { name: 'Depth', exact: true });
  const live = page.locator('.layout-preview [data-current] img');
  await depth.press('Home');
  await expect(live).toHaveAttribute('src', /^data:image\/svg/);
  const edited = await live.getAttribute('src');
  await page.getByRole('button', { name: 'Edit Reef' }).click();
  await expect(depth).toHaveValue('50');
  await page.getByRole('button', { name: 'Edit Orbit' }).click();
  await expect(depth).toHaveValue('0');
  const file = page.waitForEvent('download');
  await page.locator('[data-print-save]').click();
  const saved = await file;
  expect(await readFile(await saved.path(), 'utf8')).toBe(decodeURIComponent(edited?.split(',')[1] ?? ''));
  await page.locator('[data-reset-print]').click();
  await expect(live).toHaveAttribute('src', '/art/orbit.svg');
});

test('twist accepts a calculation, preserves the angle for each print and cancels invalid edits', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/#playground');
  const angle = page.getByRole('slider', { name: 'Twist', exact: true });
  const input = page.getByRole('textbox', { name: 'Twist in degrees' });
  const image = page.locator('.layout-preview [data-current] img');
  await input.click();
  await input.pressSequentially('-(180/2)');
  await input.press('Enter');
  await expect(angle).toHaveValue('-90');
  await expect(angle).toHaveAttribute('aria-valuetext', '-90°');
  await expect(image).toHaveAttribute(
    'src',
    `data:image/svg+xml;charset=utf-8,${encodeURIComponent(renderPrint('Folio', { twist: -90 }))}`,
  );
  await input.fill('12/0');
  await input.press('Enter');
  await expect(input).toHaveAttribute('aria-invalid', 'true');
  await input.press('Escape');
  await expect(input).toHaveValue('-90');
  await page.getByRole('button', { name: 'Edit Orbit' }).click();
  await expect(angle).toHaveValue('0');
  await angle.press('Shift+ArrowRight');
  await expect(input).toHaveValue('10');
  await page.getByRole('button', { name: 'Edit Folio' }).click();
  await expect(angle).toHaveValue('-90');
  await page.locator('[data-reset-print]').click();
  await expect(input).toHaveValue('0');
  await expect(image).toHaveAttribute('src', '/art/folio.svg');
});

test('dragging a print sets its twist and a click opens the edited print', async ({ page }) => {
  await page.goto('/#playground');
  const canvas = page.locator('.layout-preview [data-current]');
  const rect = await canvas.boundingBox();
  if (!rect) throw new Error('Print canvas missing');
  const y = rect.y + rect.height / 2;
  await page.mouse.move(rect.x + rect.width * 0.25, y);
  await page.mouse.down();
  await page.mouse.move(rect.x + rect.width * 0.55, y, { steps: 6 });
  await page.mouse.up();
  await expect(page.locator('#print-viewer')).toBeHidden();
  expect(Number(await page.getByRole('slider', { name: 'Twist', exact: true }).inputValue())).toBeCloseTo(90, 0);
  const art = await canvas.locator('img').getAttribute('src');
  expect(art).toMatch(/^data:image\/svg/);
  await canvas.click();
  await expect(page.locator('#print-viewer')).toBeVisible();
  expect(await page.locator('#print-viewer img').getAttribute('src')).toBe(art);
  expect(await page.locator('#print-viewer a').getAttribute('href')).toBe(art);
});

test('a moving print can be paused and saved at its current twist', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'no-preference' });
  await page.goto('/#playground');
  const play = page.getByRole('button', { name: 'Animate print' });
  const twist = page.getByRole('slider', { name: 'Twist', exact: true });
  await play.click();
  await expect(play).toHaveAttribute('aria-pressed', 'true');
  await expect(twist).not.toHaveValue('0');
  await play.click();
  await expect(play).toHaveAttribute('aria-pressed', 'false');
  const current = await page.locator('.layout-preview [data-current] img').getAttribute('src');
  expect(current).toMatch(/^data:image\/svg/);
  expect(await page.locator('[data-print-save]').getAttribute('href')).toEqual(current);
  expect(await page.locator('.print-roll [aria-pressed="true"] img').getAttribute('src')).toEqual(current);
  await play.click();
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await expect(page.locator('[data-animate-print]')).toBeHidden();
  await expect(page.locator('[data-animate-print]')).toHaveAttribute('aria-pressed', 'false');
});

test('changing slides never scales the artwork fit or animates the text', async ({ page }) => {
  await page.goto('/showcase/#top');
  const app = page.locator('#b-slides');
  const slide = app.locator('.sl-stage .sl-slide');
  const scale = await slide.evaluate((node) => getComputedStyle(node).scale);
  for (const i of [1, 2, 0]) {
    await app.locator('.sl-thumb').nth(i).click();
    await expect(slide).toHaveAttribute('data-index', String(i));
    expect(await slide.evaluate((node) => getComputedStyle(node).scale)).toBe(scale);
    expect(
      await slide.evaluate(
        (node) => node.getAnimations().length + (node.querySelector('.sl-title')?.getAnimations().length ?? 0),
      ),
    ).toBe(0);
  }
});

test('the portfolio works without a GPU and with reduced motion', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.addInitScript(() => {
    const canvas = HTMLCanvasElement.prototype;
    canvas.getContext = new Proxy(canvas.getContext, {
      apply(target, receiver, args) {
        return args[0] === 'webgl2' ? null : Reflect.apply(target, receiver, args);
      },
    });
  });
  await page.goto('/showcase/#website');
  const art = page.locator('.ws-gallery');
  await expect(art.locator('img')).toBeVisible();
  await art.getByRole('button', { name: 'Previous sculpture' }).click();
  await expect(art).toHaveAttribute('data-work', '2');
  await art.getByRole('button', { name: 'About the work' }).click();
  await expect(art.locator('[data-work-description]')).toBeVisible();
  await art.getByRole('button', { name: 'Next sculpture' }).click();
  await expect(art).toHaveAttribute('data-work', '0');
  await expect(art.locator('[data-spin]')).toBeHidden();
});

test.describe('on a touch screen', () => {
  test.use({ hasTouch: true, viewport: { width: 390, height: 844 } });

  test('a tapped tab takes the place and the plate before the next page loads', async ({ page }) => {
    await page.goto('/docs/', { waitUntil: 'networkidle' });
    // Registered after the page's own listeners: the tap marks its place, then the navigation is dropped to watch it.
    await page.evaluate(() => window.addEventListener('click', (event) => event.preventDefault()));
    const bar = page.locator('.site > .cz-tabbar');
    const tab = bar.getByText('Showcase', { exact: true });
    const box = await tab.boundingBox();
    if (!box) throw new Error('no tab');
    await page.touchscreen.tap(box.x + box.width / 2, box.y + box.height / 2);
    await expect(bar.locator('[aria-current="page"]')).toHaveText('Showcase');
    await expect(bar.locator(':scope > .cz-glide')).toHaveCount(1);
    const centre = () =>
      bar.locator(':scope > .cz-glide').evaluate((plate) => {
        const rect = plate.getBoundingClientRect();
        return rect.left + rect.width / 2;
      });
    await expect.poll(centre).toBeGreaterThan(box.x);
    await expect.poll(centre).toBeLessThan(box.x + box.width);
  });
});
