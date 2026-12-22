import { expect, type Page, test } from '@playwright/test';
import { motionEnds, openPlayground } from './page.ts';

// An inspector's heading actions are buttons of their own: a popover button opens its popover and a submit button
// submits its form, with motion on or off, and the section they sit in stays as it is.

const FIXTURE = `
<form id="probe-form" style="position: fixed; z-index: 2147483000; inset-block-start: 8px; inset-inline-start: 8px; inline-size: 260px">
  <aside class="cz-inspector" aria-label="Probe">
    <details class="cz-inspector-section" id="probe-fill" open>
      <summary class="cz-inspector-heading">Fill
        <span class="cz-inspector-actions">
          <button type="button" class="cz-button" data-variant="ghost" data-icon data-size="sm" popovertarget="probe-pop" aria-label="Add a fill">+</button>
          <button type="submit" class="cz-button" data-variant="ghost" data-icon data-size="sm" aria-label="Apply">=</button>
        </span>
      </summary>
      <div class="cz-inspector-body"><div class="cz-inspector-row"><span class="cz-inspector-label">Colour</span><span>Ink</span></div></div>
    </details>
  </aside>
</form>
<div id="probe-pop" popover>Fills</div>`;

async function open(page: Page): Promise<void> {
  await openPlayground(page, 'design');
  await page.evaluate(async (html) => {
    document.body.insertAdjacentHTML('beforeend', html);
    const counts = { submitted: 0 };
    document.getElementById('probe-form')?.addEventListener('submit', (event) => {
      event.preventDefault();
      counts.submitted += 1;
    });
    Object.assign(window, { counts });
    // enhance() wires the inspector as it arrives; a frame on, that has run.
    await new Promise((resolve) => requestAnimationFrame(resolve));
  }, FIXTURE);
}

for (const motion of ['no-preference', 'reduce'] as const) {
  test(`heading actions keep their own behaviour with motion ${motion === 'reduce' ? 'off' : 'on'}`, async ({
    page,
  }) => {
    await page.emulateMedia({ reducedMotion: motion });
    await open(page);
    await page.getByRole('button', { name: 'Add a fill' }).click();
    expect(await page.locator('#probe-pop').evaluate((pop) => pop.matches(':popover-open'))).toBe(true);
    await page.keyboard.press('Escape');
    await page.getByRole('button', { name: 'Apply' }).click();
    expect(await page.evaluate(() => (window as unknown as { counts: { submitted: number } }).counts.submitted)).toBe(
      1,
    );
    // Once nothing in it moves, the section has not started to fold.
    await motionEnds(page.locator('#probe-fill'));
    await expect(page.locator('#probe-fill')).toHaveAttribute('open', '');
    // The heading itself still folds the section.
    await page.locator('#probe-fill > summary').click({ position: { x: 12, y: 8 } });
    await expect(page.locator('#probe-fill')).not.toHaveAttribute('open', '');
  });
}

test('a press while a section folds takes it back, and a section added later folds like the first ones', async ({
  page,
}) => {
  await open(page);
  const heading = { position: { x: 12, y: 8 } };
  const section = page.locator('#probe-fill');
  await section.locator('summary').click(heading);
  await section.locator('summary').click(heading);
  await motionEnds(section);
  await expect(section).toHaveAttribute('open', '');
  await page.locator('#probe-form > .cz-inspector').evaluate((root) => {
    root.insertAdjacentHTML(
      'beforeend',
      '<details class="cz-inspector-section" id="probe-late" open><summary class="cz-inspector-heading">Stroke</summary><div class="cz-inspector-body"><div class="cz-inspector-row"><span>Ink</span></div></div></details>',
    );
  });
  const late = page.locator('#probe-late');
  await late.locator('summary').click(heading);
  await expect(late).toHaveAttribute('data-closing', '');
  await expect(late).not.toHaveAttribute('open', '');
});
