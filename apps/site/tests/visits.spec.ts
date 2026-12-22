import { expect, type Locator, type Page, test } from '@playwright/test';
import { LOCAL_PASSWORD } from '../scripts/local.ts';
import type { Elsewhere } from '../worker/index.ts';
import type { Numbers } from '../worker/stats.ts';
import { layoutFaults, motionEnds } from './site-pages.ts';

/** Stands in for a person: a browser that a script drives says so, and is not counted. */
const asPerson = (page: Page): Promise<unknown> =>
  page.addInitScript(() => Object.defineProperty(navigator, 'webdriver', { get: () => false }));

/** What the page sends to be counted, as it is sent. */
function sent(page: Page): Record<string, unknown>[] {
  const events: Record<string, unknown>[] = [];
  page.on('request', (request) => {
    if (new URL(request.url()).pathname === '/e') events.push(request.postDataJSON());
  });
  return events;
}

const panel = (page: Page, title: string): Locator =>
  page.locator('[data-panel]').filter({ has: page.getByRole('heading', { name: title }) });

test('what a visitor does comes out on the page of numbers', async ({ page, browserName }) => {
  await asPerson(page);
  const events = sent(page);
  // The local server counts every browser's visit, so each of them comes with a name of its own.
  const campaign = `launch-${browserName}`;
  await page.goto(`/?utm_source=${browserName}&utm_campaign=${campaign}`);
  await page.goto('/docs/installation/');
  await page.getByRole('button', { name: 'Copy code' }).first().click();
  await expect(page.locator('.docs-copy[data-copied]')).toBeVisible();
  await page.goto('/icons/');
  await page.locator('[data-icon-query]').fill('no such icon');
  await expect.poll(() => events.at(-1)).toMatchObject({ kind: 'icon-search', detail: 'no such icon', value: 0 });

  await page.goto('/stats/');
  await page.getByLabel('Password').fill('not this');
  await page.getByRole('button', { name: 'Open' }).click();
  await expect(page.getByRole('alert')).toHaveText('That is not the password.');
  await page.getByLabel('Password').fill(LOCAL_PASSWORD);
  await page.getByRole('button', { name: 'Open' }).click();

  const from = panel(page, 'Where they come from');
  await expect(from.getByRole('row', { name: `${browserName} Campaigns 1` })).toBeVisible();
  await from.getByText('Campaigns', { exact: true }).first().click();
  await expect(from.getByRole('row', { name: `${campaign} 1` })).toBeVisible();
  await expect(panel(page, 'What they look at').getByRole('row', { name: /^Installation/ })).toBeVisible();
  await expect(panel(page, 'What they do').getByRole('row', { name: /^npm i crumza/ })).toBeVisible();
  await expect(panel(page, 'What they search for').getByRole('row', { name: /^no such icon icons/ })).toBeVisible();
});

test('a visitor whose browser asks not to be tracked sends nothing', async ({ page }) => {
  await asPerson(page);
  const events = sent(page);
  await page.goto('/docs/');
  await expect.poll(() => events.map(({ kind, path }) => `${kind} ${path}`)).toEqual(['view /docs/']);
  events.length = 0;
  await page.addInitScript(() => Object.defineProperty(navigator, 'globalPrivacyControl', { get: () => true }));
  // What the first page says while it is left still counts; the page after it says nothing.
  await page.goto('/about/', { waitUntil: 'networkidle' });
  expect(events.filter(({ path }) => path === '/about/')).toEqual([]);
});

test('a page works where the browser cannot send what it counts', async ({ page }) => {
  await asPerson(page);
  await page.addInitScript(() => Object.defineProperty(navigator, 'sendBeacon', { value: undefined }));
  await page.goto('/docs/components/select/');
  await page.getByRole('radio', { name: 'React' }).first().check({ force: true });
  await expect(page.locator('html')).toHaveAttribute('data-code-for', 'react');
});

test.describe('the page of numbers', () => {
  const days = Array.from({ length: 7 }, (_, i) => `2027-01-${String(i + 4).padStart(2, '0')}`);
  const line = (name: string, total: number): { name: string; total: number } => ({ name, total });
  const answer = (here: number): Numbers & Elsewhere => ({
    range: 7,
    since: '2027-01-05',
    here,
    now: { visitors: 1210, views: 3402, seconds: 90_750, commands: 96 },
    before: { visitors: 1000, views: 3402, seconds: 80_000, commands: 0 },
    // The first day was not counted.
    slots: days.map((slot, i) =>
      i === 0 ? { slot } : { slot, visitors: i * 40, views: i * 100, seconds: i * 3000, commands: i },
    ),
    steps: { came: 1210, docs: 800, copied: 300, installed: 96 },
    lists: {
      sources: [{ ...line('Google', 640), channel: 'Search' }, line('Direct', 70)],
      pages: [{ ...line('/docs/components/select/', 411), each: 64 }, line('/', 300)],
      countries: [line('IN', 500), line('XX', 1)],
      copied: [line(`npx crumza add ${'a-very-long-name-'.repeat(6)}`, 12)],
    },
    downloads: days.map((day, i) => ({ day, downloads: i > 4 ? 0 : 10 })),
    stars: 1,
  });

  test.beforeEach(async ({ page }) => {
    await page.route('**/stats/data*', (route) => route.fulfill({ json: answer(3) }));
    await page.goto('/stats/');
    await expect(page.locator('[data-measure="visitors"] .stats-figure')).toHaveText('1,210');
  });

  test('says who is here, how the range compares, and names pages and countries in plain words', async ({ page }) => {
    await expect(page.getByText('3 people here now')).toBeVisible();
    await expect(page.getByText('1 star on GitHub')).toBeVisible();
    await expect(page.getByText('Counting since January 5')).toBeVisible();
    await expect(page.locator('[data-measure="visitors"] .stats-change')).toHaveText('↑ 21%');
    await expect(page.locator('[data-measure="commands"] .stats-change')).toHaveText('');
    await expect(page.locator('[data-measure="downloads"] .stats-figure')).toHaveText('50');
    await expect(page.getByRole('row', { name: 'Select 1:04 each 411' })).toBeVisible();
    await page.getByText('Countries', { exact: true }).click();
    await expect(page.getByRole('row', { name: 'India 500' })).toBeVisible();
    await expect(page.getByRole('row', { name: 'Not known 1' })).toBeVisible();
  });

  test('its line is read by the keys and by a pointer', async ({ page }) => {
    const chart = page.getByRole('slider', { name: 'Visitors' });
    const readout = page.locator('.stats-readout');
    await page.getByRole('radio', { name: /^Visitors/ }).focus();
    await page.keyboard.press('Tab');
    await expect(chart).toHaveAttribute('aria-valuetext', 'Sunday, January 10: 240 visitors');
    await page.keyboard.press('ArrowLeft');
    await expect(chart).toHaveAttribute('aria-valuetext', 'Saturday, January 9: 200 visitors');
    await page.keyboard.press('Home');
    // Not the fourth, which was not counted.
    await expect(readout).toHaveText('40 visitors Tuesday, January 5');
    await page.locator('body').click({ position: { x: 4, y: 300 } });
    await expect(readout).toHaveCSS('opacity', '0');

    const box = await page.locator('.stats-plot').boundingBox();
    if (!box) throw new Error('The chart is not drawn');
    await page.mouse.move(box.x + box.width / 2, box.y + 40);
    await expect(readout).toHaveText('120 visitors Thursday, January 7');
    await expect(readout).toHaveCSS('opacity', '1');
    await page.getByRole('radio', { name: /^Time per visitor/ }).check({ force: true });
    await expect(page.getByRole('slider', { name: 'Time per visitor' })).toHaveAttribute(
      'aria-valuetext',
      'Sunday, January 10: 1:15 each',
    );
  });

  test('lays out cleanly on a phone, a tablet and a laptop', async ({ page }) => {
    for (const width of [390, 834, 1440]) {
      await page.setViewportSize({ width, height: 900 });
      await motionEnds(page.locator('.stats-body'));
      expect(await page.evaluate(layoutFaults), `${width} px`).toEqual([]);
    }
  });
});
