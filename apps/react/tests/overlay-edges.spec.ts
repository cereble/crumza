import { expect, test } from '@playwright/test';
import { motionEnds, nextFrame, openPage } from './page.ts';

// Overlays and tabs in React at their edges: a dialog opened from a dialog, a dialog asked open again while it closes,
// a popover its parent keeps shut, and tabs given no choice.

test('dialog: a submit in a dialog opened from a dialog closes only that one, and only it hears the close', async ({
  page,
}) => {
  await openPage(page);
  await page.click('#nested-open');
  await expect(page.locator('#nested-outer')).toBeVisible();
  await page.click('#nested-inner-open');
  await expect(page.locator('#nested-inner')).toBeVisible();
  await page.click('#nested-inner-done');
  await expect(page.locator('#nested-state')).toHaveText('outer open, inner closed');
  await expect(page.locator('#nested-answers')).toHaveText('inner done');
  await expect(page.locator('#nested-outer')).toBeVisible();
});

test('dialog: Cancel closes it though a required field is empty', async ({ page }) => {
  await openPage(page);
  await page.click('#nested-open');
  await expect(page.locator('#nested-outer')).toBeVisible();
  await page.click('#nested-cancel');
  await expect(page.locator('#nested-state')).toHaveText('outer closed, inner closed');
  await expect(page.locator('#nested-outer')).toBeHidden();
  await expect(page.locator('#nested-answers')).toHaveText('outer cancel');
});

test('dialog: asked open again while it shrinks away, it stays open', async ({ page }) => {
  await openPage(page);
  await page.click('#reopen-open');
  await expect(page.locator('#reopen-dialog')).toBeVisible();
  await page.click('#reopen-again');
  // Once its motion has ended, it has not gone on to close.
  await motionEnds(page.locator('#reopen-dialog'));
  await expect(page.locator('#reopen-state')).toHaveText('open');
  expect(await page.locator('#reopen-dialog').evaluate((dialog) => (dialog as HTMLDialogElement).open)).toBe(true);
});

test('popover: a parent that keeps it shut keeps it shut, and still hears the ask', async ({ page }) => {
  await openPage(page);
  await page.click('#shut-trigger');
  await expect(page.locator('#shut-asked')).toHaveText('1');
  // React has answered the press by the next frame.
  await nextFrame(page);
  expect(await page.locator('[data-demo="shut-panel"]').evaluate((panel) => panel.matches(':popover-open'))).toBe(
    false,
  );
});

test('tabs: with no choice given, the first tab that can be chosen is, and a disabled tab never is', async ({
  page,
}) => {
  await openPage(page);
  const tabs = page.locator('#tabs-fallback');
  const details = tabs.getByRole('tab', { name: 'Details' });
  const draft = tabs.getByRole('tab', { name: 'Draft' });
  await expect(details).toHaveAttribute('aria-selected', 'true');
  await expect(details).toHaveAttribute('tabindex', '0');
  await expect(tabs.getByRole('tabpanel')).toHaveText('Sent on 2 March.');
  await draft.click({ force: true });
  await expect(draft).toHaveAttribute('aria-selected', 'false');
  await details.focus();
  await page.keyboard.press('ArrowLeft');
  // Back from the first enabled tab wraps to the last, passing over the disabled one.
  await expect(tabs.getByRole('tab', { name: 'Activity' })).toBeFocused();
  await expect(page.locator('#tabs-fallback-value')).toHaveText('activity');
});
