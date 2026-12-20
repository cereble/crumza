import { expect, test } from '@playwright/test';
import { watchConsole } from './site-pages.ts';

test.beforeEach(({ page }) => watchConsole(page));

// The home page's icon wall: a few dozen of the icons, a spotlight on the one picked, and the two styles.

test('picking an icon puts it in the spotlight with its own add command, and Solid draws every icon filled', async ({
  page,
}) => {
  await page.goto('/');
  const band = page.locator('[data-icon-band]');
  await band.scrollIntoViewIfNeeded();
  // Its motion arrives once the wall is near, in one small stylesheet of its own.
  await expect(page.locator('link[href^="/assets/icons/home-"]')).toHaveCount(1);

  const rocket = band.locator('.wall-cell[data-slug="rocket"]');
  await rocket.click();
  await expect(rocket).toHaveAttribute('aria-pressed', 'true');
  await expect(band.locator('.wall-cell[aria-pressed="true"]')).toHaveCount(1);
  await expect(band.locator('[data-spot-name]')).toHaveText('Rocket');
  await expect(band.locator('[data-spot] .cz-copy code')).toHaveText('npx crumza add icon-rocket');
  await expect(band.locator('[data-spot-glyph] svg')).toHaveClass(/cz-ani-rocket/);

  await band.locator('.cz-segmented label', { hasText: 'Solid' }).click();
  await expect.poll(() => band.locator('svg.cz-ani:not([data-variant="fill"])').count(), { timeout: 4000 }).toBe(0);
  await band.locator('.cz-segmented label', { hasText: 'Line' }).click();
  await expect.poll(() => band.locator('svg.cz-ani[data-variant="fill"]').count(), { timeout: 4000 }).toBe(0);
});

test('a pointer passing over the wall plays the icons near it, and each lets go when its play ends', async ({
  page,
}) => {
  // Less motion keeps the wall from breathing on its own, so every play here is the pointer's.
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/');
  const wall = page.locator('[data-wall]');
  await wall.scrollIntoViewIfNeeded();
  const box = await wall.boundingBox();
  if (!box) throw new Error('no wall');
  await page.mouse.move(box.x + 4, box.y + box.height / 2);
  await page.mouse.move(box.x + box.width - 4, box.y + box.height / 2, { steps: 12 });
  // Several icons along the path play at once, not only the one under the pointer.
  await expect.poll(() => wall.locator('svg[data-playing]').count()).toBeGreaterThan(2);
  // Holding the end pose blurs small strokes, so every play is released once it ends.
  await page.mouse.move(box.x + box.width / 2, box.y - 200);
  await expect.poll(() => wall.locator('svg[data-playing]').count(), { timeout: 6000 }).toBe(0);
});
