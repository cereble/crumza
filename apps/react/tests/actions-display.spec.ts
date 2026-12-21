import { expect, test } from '@playwright/test';
import { build } from 'esbuild';
import { openPage } from './page.ts';

// The actions and display parts in React: the words they read out come from props, a refused copy is reported, the
// chat log follows streamed text, a keyboard sort lands at once, and a stat writes its real number, on the server too.

test('stat: the server writes the real number, plainly or in the language it is given, and the change in words', async ({
  browserName,
}, info) => {
  test.skip(browserName !== 'chromium', 'renders on the server, in Node, once');
  const out = info.outputPath('ssr.mjs');
  await build({
    stdin: {
      contents: [
        "import { createElement } from 'react';",
        "import { renderToString } from 'react-dom/server';",
        "import { Stat } from './components/stat';",
        'const change = { text: "0.3%", tone: "success", trend: "down" };',
        'const labels = { up: "Up", down: "Down" };',
        'export const plain = renderToString(createElement(Stat, { label: "Revenue", value: 48210, prefix: "$" }));',
        'export const english = renderToString(createElement(Stat, { value: 48210, prefix: "$", locale: "en" }));',
        'export const german = renderToString(',
        '  createElement(Stat, { value: 2.4, places: 1, suffix: "%", locale: "de", change, labels }),',
        ');',
      ].join('\n'),
      resolveDir: new URL('../src/crumza/', import.meta.url).pathname,
      loader: 'tsx',
    },
    bundle: true,
    format: 'esm',
    platform: 'node',
    jsx: 'automatic',
    external: ['react', 'react-dom', 'react/*', 'react-dom/*'],
    outfile: out,
    logLevel: 'warning',
  });
  const html = (await import(out)) as { plain: string; english: string; german: string };
  expect(html.plain).toMatch(/class="cz-stat-value">\$48210</);
  expect(html.english).toMatch(/class="cz-stat-value">\$48,210</);
  expect(html.german).toMatch(/class="cz-stat-value">2,4%</);
  expect(html.german).toMatch(/<span class="cz-sr">Down <\/span>0\.3%/);
  // The server cannot know whether motion is on, so the digits stay for assistive technology to read.
  expect(html.plain).not.toMatch(/aria-hidden="true">\$/);
});

test('stat: the change says which way it went in words, and a screen reader hears the real number', async ({
  page,
}) => {
  await openPage(page);
  const failed = page.locator('#stat-failed');
  await expect(failed.locator('.cz-stat-delta .cz-sr')).toHaveText('Down');
  await expect(page.locator('#stat-revenue .cz-stat-delta .cz-sr')).toHaveText('Up');
  const revenue = page.locator('#stat-revenue');
  // While the count waits at zero, the digits are hidden and the real number stands in for them.
  await expect(revenue.locator('.cz-stat-value')).toHaveText('$0');
  await expect(revenue.locator('.cz-stat-row > .cz-sr')).toHaveText('$48,210');
  await expect(revenue.locator('.cz-stat-value')).toHaveAttribute('aria-hidden', 'true');
  await revenue.scrollIntoViewIfNeeded();
  await expect(revenue.locator('.cz-stat-value')).toHaveText('$48,210');
  await expect(revenue.locator('.cz-stat-value')).not.toHaveAttribute('aria-hidden');
  await expect(revenue.locator('.cz-stat-row > .cz-sr')).toHaveCount(0);
});

test('chat: the typing dots say who is writing, in words from a prop', async ({ page }) => {
  await openPage(page);
  const field = page.locator('#chat-composer textarea');
  await field.fill('Twelve people');
  await field.press('Enter');
  const typing = page.locator('#chat-log .cz-typing');
  await expect(typing).toHaveCount(1);
  await expect(typing.locator('.cz-sr')).toHaveText('Pebble is typing');
  await expect(page.getByRole('log', { name: 'Conversation with Pebble' })).toContainText('Pebble is typing');
});

test('chat: the log keeps following text that streams into the last message', async ({ page }) => {
  await openPage(page);
  const log = page.locator('#chat-log');
  await log.scrollIntoViewIfNeeded();
  const gap = (): Promise<number> =>
    log.evaluate((element) => element.scrollHeight - element.scrollTop - element.clientHeight);
  // A reply streaming in word by word grows the last message, line after line, a few words a frame.
  await log.evaluate(async (element) => {
    for (let i = 0; i < 30; i++) {
      element.lastElementChild?.append(document.createTextNode(' and a few more words'));
      await new Promise((resolve) => requestAnimationFrame(resolve));
    }
  });
  await expect.poll(gap).toBeLessThan(2);
});

test('copy: a refused clipboard is reported, with its words, a state, the text selected and the parent told', async ({
  page,
}) => {
  await page.addInitScript(() => {
    Object.defineProperty(navigator, 'clipboard', {
      configurable: true,
      value: { writeText: () => Promise.reject(new DOMException('Blocked', 'NotAllowedError')) },
    });
    document.execCommand = () => false;
  });
  await openPage(page);
  const copy = page.locator('#copy-url');
  await copy.click();
  await expect(copy).toHaveAttribute('data-failed', '');
  await expect(copy).not.toHaveAttribute('data-copied');
  await expect(copy.locator('[aria-live]')).toHaveText('Could not copy. The text is selected.');
  await expect(page.locator('#copy-failed')).toHaveText('https://example.com/mcp');
  await expect(page.locator('#copy-value')).toHaveText('');
  expect(await page.evaluate(() => getSelection()?.toString())).toBe('https://example.com/mcp');
  await expect(copy).not.toHaveAttribute('data-failed', { timeout: 3000 });
});

test('copy: a value is named as it is written, $& and all', async ({ page }) => {
  await openPage(page);
  await expect(page.locator('#copy-dollar')).toHaveAccessibleName('Copy $&');
});

test('table: a sort from the keyboard lands at once, and the table is named', async ({ page }) => {
  await openPage(page);
  const table = page.locator('#table-invoices');
  await expect(page.getByRole('table', { name: 'Invoices' })).toHaveCount(1);
  const amount = table.getByRole('columnheader', { name: 'Amount' }).getByRole('button');
  await amount.focus();
  await page.keyboard.press('Enter');
  await expect(table.locator('tbody tr').first().locator('td').last()).toHaveText('$95.00');
  const moving = await table
    .locator('tbody tr')
    .evaluateAll((rows) => rows.flatMap((row) => row.getAnimations()).length);
  expect(moving).toBe(0);
});

test('avatar group: each name is read once, the tooltip never describing a face by its own name again', async ({
  page,
}) => {
  await openPage(page);
  const group = page.locator('#avatar-group');
  const mira = group.getByRole('img', { name: 'Mira Kale' });
  await mira.hover();
  await expect(group.locator('.cz-tip')).toHaveAttribute('data-shown', '');
  await expect(group.locator('.cz-tip')).toHaveText('Mira Kale');
  await expect(mira).not.toHaveAttribute('aria-describedby');
});
