import { expect, type Page, test } from '@playwright/test';

// An inspector's heading actions are buttons of their own: a popover button opens its popover and a submit button
// submits its form, with motion on or off, and the section they sit in stays as it is.

const DESIGN = new URL('../dist/design.html', import.meta.url).href;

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

async function open(page: Page): Promise<string[]> {
  const errors: string[] = [];
  page.on('pageerror', (error) => errors.push(error.message));
  await page.goto(DESIGN, { waitUntil: 'networkidle' });
  await page.evaluate((html) => {
    document.body.insertAdjacentHTML('beforeend', html);
    const counts = { submitted: 0 };
    document.getElementById('probe-form')?.addEventListener('submit', (event) => {
      event.preventDefault();
      counts.submitted += 1;
    });
    Object.assign(window, { counts });
  }, FIXTURE);
  // enhance() wires the inspector as it arrives.
  await page.waitForTimeout(200);
  return errors;
}

for (const motion of ['no-preference', 'reduce'] as const) {
  test(`heading actions keep their own behaviour with motion ${motion === 'reduce' ? 'off' : 'on'}`, async ({
    page,
  }) => {
    await page.emulateMedia({ reducedMotion: motion });
    const errors = await open(page);
    await page.getByRole('button', { name: 'Add a fill' }).click();
    expect(await page.locator('#probe-pop').evaluate((pop) => pop.matches(':popover-open'))).toBe(true);
    await page.keyboard.press('Escape');
    await page.getByRole('button', { name: 'Apply' }).click();
    expect(await page.evaluate(() => (window as unknown as { counts: { submitted: number } }).counts.submitted)).toBe(
      1,
    );
    await page.waitForTimeout(400);
    await expect(page.locator('#probe-fill')).toHaveAttribute('open', '');
    // The heading itself still folds the section.
    await page.locator('#probe-fill > summary').click({ position: { x: 12, y: 8 } });
    await expect(page.locator('#probe-fill')).not.toHaveAttribute('open', '');
    expect(errors).toEqual([]);
  });
}
