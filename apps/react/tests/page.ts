import type { Page } from '@playwright/test';
import { settle, watchConsole } from '../../../packages/ui/tests/browser.ts';

export {
  keysKeepTheirOption,
  motionEnds,
  nextFrame,
  PATIENCE,
  said,
  settle,
  watchConsole,
} from '../../../packages/ui/tests/browser.ts';

export const PAGE = new URL('../index.html', import.meta.url).href;

/** Opens the React check page in a given mode, settled. */
export async function openPage(page: Page, mode: 'light' | 'dark' = 'light'): Promise<void> {
  watchConsole(page);
  await page.goto(`${PAGE}?mode=${mode}`, { waitUntil: 'networkidle' });
  // React renders the page and then runs every component's effects in one go: once a part carries the attribute its
  // behaviour sets as an effect wires it, as a tab list's gliding plate does, they all have.
  await page.locator('[data-cz-glide-host]').first().waitFor({ state: 'attached' });
  await settle(page);
}
