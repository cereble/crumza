import { expect, type Locator, test } from '@playwright/test';
import { motionEnds, PATIENCE, watchConsole } from './site-pages.ts';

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

/** Watches the stage for `ms`: whether what its tiles show stays the same for all of that time. */
async function holds(stage: Locator, ms: number): Promise<boolean> {
  const first = JSON.stringify(await read(stage));
  const until = Date.now() + ms;
  while (Date.now() < until) if (JSON.stringify(await read(stage)) !== first) return false;
  return true;
}

// The stage's beat, as in its script: a turn starts every 1.6 seconds while nobody uses it.
const BEAT = 1600;

// The components chapter plays its tiles by itself, through their own controls, while nobody uses it; a pointer in the
// stage takes it over, and nothing moves under it. It runs on the page's own time: a clock the test drives keeps a
// stage in WebKit on Linux from ever hearing that it is in view.
test('the parts stage plays its tiles on its own and holds still under a pointer', async ({ page }) => {
  test.slow();
  await page.goto('/', { waitUntil: 'networkidle' });
  const stage = page.locator('[data-parts-stage]');
  await stage.evaluate((root) => root.scrollIntoView({ block: 'center' }));
  const start = await read(stage);
  await expect
    .poll(async () => (await read(stage)).filter((tile, i) => tile !== start[i]).length, { timeout: PATIENCE })
    .toBeGreaterThanOrEqual(2);
  expect(await page.evaluate(() => document.activeElement === document.body)).toBe(true);

  // A pointer in the stage, between its tiles. Whatever was under way settles within a few beats, and then nothing
  // changes for two more.
  const box = await stage.boundingBox();
  if (!box) throw new Error('The parts stage has no box.');
  await page.mouse.move(box.x + box.width / 2, box.y + 12);
  await expect.poll(() => holds(stage, BEAT), { timeout: PATIENCE }).toBe(true);
  await motionEnds(stage);
  expect(await holds(stage, 2 * BEAT)).toBe(true);
});
