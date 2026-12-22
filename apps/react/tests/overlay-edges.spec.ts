import { expect, test } from '@playwright/test';
import { build } from 'esbuild';
import { esbuildTargets } from '../../../packages/ui/scripts/targets.ts';
import { motionEnds, nextFrame, openPage } from './page.ts';

// Overlays and tabs in React at their edges: a dialog opened from a dialog, a dialog asked open again while it closes,
// a popover its parent keeps shut, one placed above its trigger, a dialog that Escape never closes, a toast over a
// modal, a palette asked open while it shrinks, and tabs given no choice, on the server too.

// Tabs with no choice, rendered to a string as a server would, then taken over in the page as a client would.
const serverBundle = await build({
  stdin: {
    contents: `
      import { hydrateRoot } from 'react-dom/client';
      import { renderToString } from 'react-dom/server';
      import { Tab, Tabs, TabsList, TabsPanel } from './src/crumza/components/tabs';
      const app = (heard) => (
        <Tabs onValueChange={(value) => heard.push(value)}>
          <TabsList aria-label="Invoice">
            <Tab value="draft" aria-disabled="true">Draft</Tab>
            <Tab value="details">Details</Tab>
            <Tab value="activity">Activity</Tab>
          </TabsList>
          <TabsPanel value="draft">Drafts are off.</TabsPanel>
          <TabsPanel value="details">Sent on 2 March.</TabsPanel>
          <TabsPanel value="activity">Paid on 9 March.</TabsPanel>
        </Tabs>
      );
      window.serverTabs = async () => {
        const html = renderToString(app([]));
        const box = document.createElement('div');
        box.innerHTML = html;
        document.body.append(box);
        const read = () => ({
          shown: [...box.querySelectorAll('[role="tabpanel"]:not([hidden])')].map((panel) => panel.textContent),
          chosen: [...box.querySelectorAll('[role="tab"][aria-selected="true"]')].map((tab) => tab.textContent),
          stops: [...box.querySelectorAll('[role="tab"][tabindex="0"]')].map((tab) => tab.textContent),
        });
        const server = read();
        const errors = [];
        const heard = [];
        const root = hydrateRoot(box, app(heard), { onRecoverableError: (error) => errors.push(String(error)) });
        await new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve)));
        const client = read();
        root.unmount();
        box.remove();
        return { server, client, errors, heard };
      };
    `,
    resolveDir: new URL('..', import.meta.url).pathname,
    loader: 'tsx',
  },
  bundle: true,
  write: false,
  format: 'iife',
  jsx: 'automatic',
  define: { 'process.env.NODE_ENV': '"development"' },
  target: esbuildTargets(),
  logLevel: 'error',
});
const serverScript = serverBundle.outputFiles[0]?.text ?? '';

/** Where an element is drawn against the page's box: how far it sits from the bottom and the inline-end edges. */
const fromCorner = (
  box: { x: number; y: number; width: number; height: number },
  view: { width: number; height: number },
) => ({
  end: view.width - (box.x + box.width),
  bottom: view.height - (box.y + box.height),
});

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

test('dialog: a cancel that bubbles up from a file picker inside it leaves it open', async ({ page }) => {
  await openPage(page);
  await page.click('#nested-open');
  const outer = page.locator('#nested-outer');
  await expect(outer).toBeVisible();
  // What a file input fires when its picker is closed with nothing chosen.
  await page.locator('#nested-name').dispatchEvent('cancel', { bubbles: true });
  await motionEnds(outer);
  await expect(page.locator('#nested-state')).toHaveText('outer open, inner closed');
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

test('tabs: with no choice given, the server and the first client render already show the first tab that can be chosen', async ({
  page,
}) => {
  await openPage(page);
  // The parent hears of a choice only when someone makes one.
  await expect(page.locator('#tabs-fallback-value')).toHaveText('');
  await page.addScriptTag({ content: serverScript });
  const seen = await page.evaluate(() => (window as unknown as { serverTabs: () => Promise<unknown> }).serverTabs());
  const one = { shown: ['Sent on 2 March.'], chosen: ['Details'], stops: ['Details'] };
  expect(seen).toEqual({ server: one, client: one, errors: [], heard: [] });
});

test('popover: side and align place it above its trigger, its end on the trigger’s end', async ({ page }) => {
  await openPage(page);
  const trigger = page.locator('#side-trigger');
  await trigger.scrollIntoViewIfNeeded();
  await trigger.click();
  const panel = page.locator('[data-demo="side-panel"]');
  await expect(panel).toBeVisible();
  await motionEnds(panel);
  const [t, p] = await Promise.all([trigger.boundingBox(), panel.boundingBox()]);
  expect(t && p).toBeTruthy();
  if (!t || !p) return;
  expect(p.y + p.height).toBeLessThanOrEqual(t.y);
  expect(Math.abs(p.x + p.width - (t.x + t.width))).toBeLessThan(2);
});

test('dialog: one not dismissable stays open however often Escape is pressed', async ({ page }) => {
  await openPage(page);
  await page.click('#dialog-terms-open');
  const terms = page.locator('#dialog-terms');
  await expect(terms).toBeVisible();
  await motionEnds(terms);
  for (let press = 0; press < 3; press++) await page.keyboard.press('Escape');
  await motionEnds(terms);
  expect(await terms.evaluate((dialog) => (dialog as HTMLDialogElement).open)).toBe(true);
  await terms.getByRole('button', { name: 'Accept' }).click();
  await expect(terms).toBeHidden();
});

test('toast: over a modal dialog it is drawn at the window’s corner, clear of the dialog’s buttons, and can be pressed', async ({
  page,
}) => {
  await openPage(page);
  const dialog = page.locator('#dialog-delete');
  await page.locator('#dialog-open').click();
  await expect(dialog).toBeVisible();
  await motionEnds(dialog);
  // Everything behind the modal is inert, so the toast's button is pressed from script.
  await page.evaluate(() => document.querySelector<HTMLElement>('#toast-action')?.click());
  const toast = page.locator('.cz-toast', { hasText: 'Message archived' });
  await expect(toast).toHaveCount(1);
  await motionEnds(page.locator('ol.cz-toaster'));
  // The corner of the page's own box: a modal keeps the scrollbar's room, which on Linux and Windows has a width, and
  // the page's box ends where that room begins.
  const view = await page.evaluate(() => ({
    width: document.documentElement.getBoundingClientRect().right,
    height: document.documentElement.clientHeight,
  }));
  const [box, actions] = await Promise.all([toast.boundingBox(), dialog.locator('.cz-dialog-actions').boundingBox()]);
  expect(box && actions).toBeTruthy();
  if (!box || !actions) return;
  const spot = fromCorner(box, view);
  expect(spot.end).toBeGreaterThanOrEqual(0);
  expect(spot.end).toBeLessThanOrEqual(20);
  expect(spot.bottom).toBeGreaterThanOrEqual(0);
  expect(spot.bottom).toBeLessThanOrEqual(20);
  const apart =
    box.x + box.width <= actions.x ||
    box.x >= actions.x + actions.width ||
    box.y + box.height <= actions.y ||
    box.y >= actions.y + actions.height;
  expect(apart).toBe(true);
  // A real click, which lands only where the toast is drawn on top and not inert.
  await toast.getByRole('button', { name: 'Undo' }).click();
  await expect(page.locator('.cz-toast', { hasText: 'Restored' })).toHaveCount(1);
});

test('command: asked open again by its shortcut while it shrinks away, it stays open', async ({ page }) => {
  await openPage(page);
  await page.click('#command-open');
  const palette = page.locator('#command-palette');
  await expect(palette).toBeVisible();
  await motionEnds(palette);
  // The shortcut closes it; a frame on, while it still shrinks, the shortcut asks for it again.
  await page.evaluate(async () => {
    const press = (): void => {
      document.dispatchEvent(
        new KeyboardEvent('keydown', { key: 'k', code: 'KeyK', metaKey: true, ctrlKey: true, bubbles: true }),
      );
    };
    press();
    await new Promise((resolve) => requestAnimationFrame(resolve));
    press();
  });
  await motionEnds(palette);
  expect(await palette.evaluate((dialog) => (dialog as HTMLDialogElement).open)).toBe(true);
});
