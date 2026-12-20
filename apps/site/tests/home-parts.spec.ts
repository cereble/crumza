import { expect, type Locator, test } from '@playwright/test';
import { motionEnds, watchConsole } from './site-pages.ts';

test.beforeEach(({ page }) => watchConsole(page));

/** What every tile of the parts stage shows: its controls' choices, values and states, one string a tile. */
const read = (stage: Locator): Promise<string[]> =>
  stage.evaluate((root) =>
    [...root.querySelectorAll<HTMLElement>('[data-tile]')].map((tile) =>
      [
        ...tile.querySelectorAll<HTMLElement>(
          'input, [aria-selected], [aria-pressed], [aria-valuenow], .cz-select-value, .cz-button',
        ),
      ]
        .map((part) =>
          part instanceof HTMLInputElement
            ? `${part.checked}:${part.value}`
            : [
                part.getAttribute('aria-selected'),
                part.getAttribute('aria-pressed'),
                part.getAttribute('aria-valuenow'),
                part.dataset.state,
                part.matches('.cz-select-value') ? part.textContent : null,
              ].join(':'),
        )
        .join('|'),
    ),
  );

// The components chapter plays its tiles by itself, through their own controls, while nobody uses it; a pointer in the
// stage takes it over, and nothing moves under it.
test('the parts stage plays its tiles on its own and holds still under a pointer', async ({ page }) => {
  test.setTimeout(40_000);
  // Its beats run on the page's clock, which flows on its own until the test moves it on past the hold.
  await page.clock.install();
  await page.goto('/', { waitUntil: 'networkidle' });
  const stage = page.locator('[data-parts-stage]');
  await stage.evaluate((root) => root.scrollIntoView({ block: 'center' }));
  const start = await read(stage);
  await expect
    .poll(async () => (await read(stage)).filter((tile, i) => tile !== start[i]).length, { timeout: 12_000 })
    .toBeGreaterThanOrEqual(2);
  expect(await page.evaluate(() => document.activeElement === document.body)).toBe(true);

  // A pointer in the stage, between its tiles. Whatever was under way settles, then nothing changes for two beats.
  const box = await stage.boundingBox();
  if (!box) throw new Error('The parts stage has no box.');
  await page.mouse.move(box.x + box.width / 2, box.y + 12);
  await page.clock.runFor(3000);
  await motionEnds(stage);
  const held = await read(stage);
  await page.clock.runFor(4000);
  await motionEnds(stage);
  expect(await read(stage)).toEqual(held);
});
