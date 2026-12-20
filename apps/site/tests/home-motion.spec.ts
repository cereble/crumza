import { expect, test } from '@playwright/test';
import { watchConsole } from './site-pages.ts';

test.beforeEach(({ page }) => watchConsole(page));

// The motion chapter: a spring's numbers follow the choice, and Launch carries the puck to the far end on that spring
// while its line draws, frame by frame.

test('Launch springs the puck to the far end as its line draws, and a spring change shows its numbers', async ({
  page,
}) => {
  await page.goto('/');
  const stage = page.locator('[data-spring-stage]');
  await stage.scrollIntoViewIfNeeded();

  // Choosing a spring rolls its stiffness and damping in. It also keeps the puck from launching on its own.
  await stage.locator('.cz-segmented label', { hasText: 'Pop' }).click();
  await expect(stage.locator('[data-spring-stiffness]')).toHaveText('680');
  await expect(stage.locator('[data-spring-damping]')).toHaveText('21');

  // From rest, at whichever end it is.
  await expect(stage).not.toHaveAttribute('data-moving');
  const from = await stage.getAttribute('data-target');
  const far = from === 'end' ? 0 : 1;

  // Count the line's points every frame from the launch until the puck rests.
  const drawn = page.evaluate(
    () =>
      new Promise<number[]>((resolve) => {
        const root = document.querySelector('[data-spring-stage]');
        const points = () =>
          (root?.querySelector('.spring-line[data-role="live"]')?.getAttribute('d')?.match(/[ML]/g) ?? []).length;
        const counts: number[] = [];
        const sample = (): void => {
          const moving = root?.hasAttribute('data-moving') ?? false;
          if (moving) counts.push(points());
          else if (counts.length > 0) {
            counts.push(points());
            resolve(counts);
            return;
          }
          requestAnimationFrame(sample);
        };
        requestAnimationFrame(sample);
      }),
  );
  await stage.locator('[data-spring-launch]').click();
  await expect(stage).toHaveAttribute('data-target', from === 'end' ? 'start' : 'end');
  const counts = await drawn;

  // It drew over many frames, and the whole way there.
  expect(counts.length).toBeGreaterThan(5);
  expect(counts.at(-1) ?? 0).toBeGreaterThan((counts[0] ?? 0) + 50);
  const puck = await stage.locator('[data-spring-puck]').boundingBox();
  const rest = await stage.locator('.spring-rest').nth(far).boundingBox();
  expect(Math.abs((puck?.x ?? 0) - (rest?.x ?? Number.NaN))).toBeLessThan(1);
});
