import type { Page } from '@playwright/test';

export const PAGE = new URL('../index.html', import.meta.url).href;

/** Opens the React check page in a given mode, settled. */
export async function openPage(page: Page, mode: 'light' | 'dark' = 'light'): Promise<void> {
  await page.goto(`${PAGE}?mode=${mode}`, { waitUntil: 'networkidle' });
  await page.waitForTimeout(200);
}
