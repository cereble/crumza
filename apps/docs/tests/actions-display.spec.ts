import { readFileSync, writeFileSync } from 'node:fs';
import { expect, type Page, type TestInfo, test } from '@playwright/test';
import { build } from 'esbuild';
import { esbuildTargets } from '../../../packages/ui/scripts/targets.ts';
import { motionEnds, openDocs, watchConsole } from './page.ts';

// The actions and display parts in plain HTML: what they say and select when a copy fails, how a chat log follows,
// what a stat puts in front of a screen reader, how a table sorts and takes focus, and that each disposer puts back
// what it set. Most run on a bed page of their own, with the docs' styles and the behaviours handed over unwired, so
// each test attaches and disposes exactly what it means to.

const kit = new URL('../src/crumza/', import.meta.url);
const bundle = await build({
  stdin: {
    contents: [
      "import { alert } from './components/alert';",
      "import { chatLog, composer } from './components/chat';",
      "import { copy } from './components/copy';",
      "import { stat } from './components/stat';",
      "import { table } from './components/table';",
      "import { themeToggle } from './components/theme-toggle';",
      "import { spotlight } from './lib/motion/effects';",
      'const cardLight = (root) => spotlight("a.cz-card, button.cz-card", root);',
      'Object.assign(window, { czParts: { alert, cardLight, chatLog, composer, copy, stat, table, themeToggle } });',
    ].join('\n'),
    resolveDir: new URL('.', kit).pathname,
    loader: 'ts',
  },
  bundle: true,
  write: false,
  format: 'iife',
  target: esbuildTargets(),
  logLevel: 'warning',
});
const script = bundle.outputFiles[0]?.text ?? '';
const styles = new URL('../dist/docs.css', import.meta.url).href;

type Attach = (element: HTMLElement) => () => void;
interface Parts {
  readonly alert: Attach;
  readonly cardLight: Attach;
  readonly chatLog: Attach;
  readonly composer: Attach;
  readonly copy: Attach;
  readonly stat: Attach;
  readonly table: Attach;
  readonly themeToggle: Attach;
}
declare global {
  interface Window {
    czParts: Parts;
    czUndo: (() => void)[];
  }
}

/** Opens a page holding `body`, with the docs' styles and the behaviours ready on `window.czParts`, none wired. */
async function bed(page: Page, info: TestInfo, body: string, lang = 'en'): Promise<void> {
  watchConsole(page);
  const file = info.outputPath('bed.html');
  writeFileSync(
    file,
    `<!doctype html><html lang="${lang}"><head><meta charset="utf-8"><link rel="stylesheet" href="${styles}"></head>` +
      `<body style="padding: 24px">${body}<script>${script}</script><script>window.czUndo = [];</script></body></html>`,
  );
  await page.goto(`file://${file}`, { waitUntil: 'load' });
}

/** Attaches a behaviour to the element `selector` finds, keeping its disposer in `window.czUndo`. */
const wire = (page: Page, name: keyof Parts, selector: string): Promise<void> =>
  page.evaluate(
    ([behaviour, query]) => {
      const element = document.querySelector<HTMLElement>(query);
      if (!element) throw new Error(`no ${query}`);
      window.czUndo.push(window.czParts[behaviour](element));
    },
    [name, selector] as const,
  );

const disposeAll = (page: Page): Promise<void> =>
  page.evaluate(() => {
    for (const undo of window.czUndo.splice(0).reverse()) undo();
  });

test('copy: a refused clipboard is reported, with an event, a state and the text selected for a copy by hand', async ({
  page,
}) => {
  await page.addInitScript(() => {
    Object.defineProperty(navigator, 'clipboard', {
      configurable: true,
      value: { writeText: () => Promise.reject(new DOMException('Blocked', 'NotAllowedError')) },
    });
    document.execCommand = () => false;
  });
  await openDocs(page);
  const button = page.locator('#copy .cz-copy').nth(1);
  await page.evaluate(() => {
    const failed: string[] = [];
    Object.assign(window, { failed });
    document.addEventListener('cz:copy-failed', (event) =>
      failed.push((event as CustomEvent<{ value: string }>).detail.value),
    );
  });
  await button.click();
  await expect(button).toHaveAttribute('data-failed', '');
  await expect(button).not.toHaveAttribute('data-copied');
  await expect(button.locator('[aria-live]')).toHaveText('Could not copy. The text is selected.');
  expect(await page.evaluate(() => getSelection()?.toString())).toBe('https://example.com/mcp');
  expect(await page.evaluate(() => (window as unknown as { failed: string[] }).failed)).toEqual([
    'https://example.com/mcp',
  ]);
  await expect(button).not.toHaveAttribute('data-failed', { timeout: 3000 });
  await expect(button.locator('[aria-live]')).toHaveText('');
});

test('copy: a failed copy keeps its failed look while the button has keyboard focus', async ({ page }, info) => {
  await bed(
    page,
    info,
    '<p>Paste <button type="button" class="cz-copy" data-label-copied="Copied" data-label-failed="Could not copy"><code>npx crumza</code><svg class="cz-copy-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg><span class="cz-sr" aria-live="polite"></span></button></p>',
  );
  // Read once the colours have finished changing.
  const look = (failed: boolean): Promise<string> =>
    page.locator('.cz-copy').evaluate(async (button, on) => {
      button.toggleAttribute('data-failed', on);
      (button as HTMLElement).focus({ focusVisible: true } as FocusOptions);
      await new Promise((resolve) => requestAnimationFrame(resolve));
      await Promise.allSettled(button.getAnimations({ subtree: true }).map((animation) => animation.finished));
      const icon = button.querySelector('.cz-copy-icon') as Element;
      return `${getComputedStyle(button).backgroundColor} ${getComputedStyle(icon).color}`;
    }, failed);
  expect(await look(true)).not.toBe(await look(false));
});

test('card: the light comes off the cards it lit when it is undone', async ({ page }, info) => {
  await bed(
    page,
    info,
    '<div id="cards"><a class="cz-card" href="#one" style="display: block; padding: 40px">One</a></div>',
  );
  await wire(page, 'cardLight', '#cards');
  const card = page.locator('.cz-card');
  const box = await card.boundingBox();
  if (!box) throw new Error('no card');
  await page.mouse.move(box.x + 10, box.y + 10);
  await page.mouse.move(box.x + 30, box.y + 20);
  await expect.poll(() => card.evaluate((element) => element.style.getPropertyValue('--cz-mx'))).not.toBe('');
  await disposeAll(page);
  expect(
    await card.evaluate((element) => [
      element.style.getPropertyValue('--cz-mx'),
      element.style.getPropertyValue('--cz-my'),
      element.style.padding,
    ]),
  ).toEqual(['', '', '40px']);
});

test('theme toggle: disposing puts back the aria-pressed the button came with', async ({ page }, info) => {
  await bed(page, info, '<button type="button" class="cz-button cz-theme-toggle" aria-label="Dark mode">x</button>');
  await wire(page, 'themeToggle', '.cz-theme-toggle');
  const toggle = page.locator('.cz-theme-toggle');
  await expect(toggle).toHaveAttribute('aria-pressed', 'false');
  await disposeAll(page);
  await expect(toggle).not.toHaveAttribute('aria-pressed');
});

test('alert: disposed while it folds, the alert stays on the page as it was', async ({ page }, info) => {
  await bed(
    page,
    info,
    `<div style="display: grid; gap: 8px">
      <div class="cz-alert" data-tone="info" role="status"><span class="cz-alert-title">New sign-in</span><button type="button" class="cz-alert-close" aria-label="Dismiss">x</button></div>
      <button type="button" id="after">After</button>
    </div>`,
  );
  await wire(page, 'alert', '.cz-alert');
  await page.locator('.cz-alert-close').click();
  await disposeAll(page);
  const alert = page.locator('.cz-alert');
  // Once anything still running has run out, the fold has not gone on.
  await motionEnds(alert);
  await expect(alert).toHaveCount(1);
  expect(
    await alert.evaluate((element) => ({
      style: element.getAttribute('style'),
      moving: element.getAnimations().length,
      opacity: getComputedStyle(element).opacity,
    })),
  ).toEqual({ style: null, moving: 0, opacity: '1' });
});

test('alert: the gap after a dismissed alert closes with the fold, not at the end', async ({ page }, info) => {
  await bed(
    page,
    info,
    `<div style="display: grid; gap: 8px">
      <div class="cz-alert" data-tone="info" role="status"><span class="cz-alert-title">New sign-in</span><button type="button" class="cz-alert-close" aria-label="Dismiss">x</button></div>
      <div class="cz-alert" data-tone="info" role="status" id="below"><span class="cz-alert-title">Below</span></div>
    </div>`,
  );
  await wire(page, 'alert', '.cz-alert');
  const folding = await page
    .locator('.cz-alert')
    .first()
    .evaluate((alert) => {
      alert.querySelector<HTMLElement>('.cz-alert-close')?.click();
      return alert
        .getAnimations()
        .filter((animation) => animation.playState === 'running')
        .some((animation) =>
          (animation.effect as KeyframeEffect).getKeyframes().some((frame) => 'marginBottom' in frame),
        );
    });
  expect(folding, 'the margin closes as the alert folds').toBe(true);
  await expect(page.locator('.cz-alert')).toHaveCount(1);
});

test('chat: disposing the composer leaves its send button as it found it', async ({ page }, info) => {
  await bed(
    page,
    info,
    '<form class="cz-composer"><textarea rows="1" aria-label="Message"></textarea><button type="submit" aria-label="Send">Send</button></form>',
  );
  await wire(page, 'composer', '.cz-composer');
  const send = page.locator('.cz-composer button');
  await expect(send).toBeDisabled();
  await disposeAll(page);
  await expect(send).toBeEnabled();
});

/** A chat log 160 px tall, full enough to scroll, with its behaviour wired and scrolled to its end. */
async function longLog(page: Page, info: TestInfo): Promise<void> {
  const messages = Array.from(
    { length: 12 },
    (_, i) => `<div class="cz-message" data-from="${i % 2 ? 'me' : 'them'}">Message ${i + 1}</div>`,
  ).join('');
  await bed(
    page,
    info,
    `<div class="cz-chat" role="log" aria-label="Conversation" style="height: 160px">${messages}</div>`,
  );
  await page.evaluate(() => {
    const log = document.querySelector<HTMLElement>('.cz-chat');
    if (log) log.scrollTop = log.scrollHeight;
  });
  await wire(page, 'chatLog', '.cz-chat');
}

/** How far the log is from its end, in pixels. */
const gap = (page: Page): Promise<number> =>
  page.locator('.cz-chat').evaluate((log) => log.scrollHeight - log.scrollTop - log.clientHeight);

/** Adds a message to the end of the log, as a page does when one arrives. */
const arrive = (page: Page, text: string): Promise<void> =>
  page.evaluate((words) => {
    const message = document.createElement('div');
    message.className = 'cz-message';
    message.dataset.from = 'them';
    message.textContent = words;
    document.querySelector('.cz-chat')?.append(message);
  }, text);

test('chat: the log keeps following text that streams into the last message', async ({ page }, info) => {
  await longLog(page, info);
  await arrive(page, 'Here');
  await expect.poll(() => gap(page)).toBeLessThan(2);
  // A reply that streams in word by word grows the last message, line after line, a few words a frame.
  await page.evaluate(async () => {
    for (let i = 0; i < 24; i++) {
      document.querySelector('.cz-chat')?.lastElementChild?.append(document.createTextNode(' and a few more words'));
      await new Promise((resolve) => requestAnimationFrame(resolve));
    }
  });
  await expect.poll(() => gap(page)).toBeLessThan(2);
});

test('chat: a second message during the glide to the first is followed too', async ({ page }, info) => {
  await longLog(page, info);
  // The second message comes in the task of the glide's first step, the log's first scroll after the first message,
  // so it always lands while the log is on its way, however fast or slow the machine is.
  const setOff = await page.locator('.cz-chat').evaluate(
    (log) =>
      new Promise<boolean>((resolve) => {
        const add = (words: string): void => {
          const message = document.createElement('div');
          message.className = 'cz-message';
          message.dataset.from = 'them';
          message.textContent = words;
          log.append(message);
        };
        // A log that never moves answers too, so the test fails here and names it, not at its own time limit.
        const never = window.setTimeout(() => resolve(false), 4000);
        log.addEventListener(
          'scroll',
          () => {
            window.clearTimeout(never);
            add('And one more');
            resolve(true);
          },
          { once: true },
        );
        // A long message, so the glide to it has far to go.
        add('A longer message that takes several lines in a narrow log. '.repeat(6));
      }),
  );
  expect(setOff, 'the log sets off for the first message').toBe(true);
  await expect.poll(() => gap(page), { timeout: 3000 }).toBeLessThan(2);
});

test('chat: the log stops following only when the reader scrolls away, and follows again back at the end', async ({
  page,
}, info) => {
  await longLog(page, info);
  const box = await page.locator('.cz-chat').boundingBox();
  if (!box) throw new Error('no log');
  await page.mouse.move(box.x + box.width / 2, box.y + box.height / 2);
  await page.mouse.wheel(0, -400);
  await expect.poll(() => gap(page)).toBeGreaterThan(100);
  const away = await gap(page);
  await arrive(page, 'While you read');
  // A log that followed would glide on every frame; this one holds still where the reader left it.
  await page.locator('.cz-chat').evaluate(async (log) => {
    let still = 0;
    let last = log.scrollTop;
    while (still < 3) {
      await new Promise((resolve) => requestAnimationFrame(resolve));
      still = log.scrollTop === last ? still + 1 : 0;
      last = log.scrollTop;
    }
  });
  expect(await gap(page)).toBeGreaterThanOrEqual(away);

  await page.mouse.wheel(0, 4000);
  await expect.poll(() => gap(page)).toBeLessThan(2);
  await arrive(page, 'Back at the end');
  await expect.poll(() => gap(page)).toBeLessThan(2);
});

test('chat: a log that opens with history starts at its end, and is a stop for the keyboard while it overflows', async ({
  page,
}, info) => {
  const messages = Array.from(
    { length: 12 },
    (_, i) => `<div class="cz-message" data-from="${i % 2 ? 'me' : 'them'}">Message ${i + 1}</div>`,
  ).join('');
  await bed(
    page,
    info,
    `<button type="button" id="before">Before</button><div class="cz-chat" role="log" aria-label="Conversation" style="height: 160px">${messages}</div>`,
  );
  await wire(page, 'chatLog', '.cz-chat');
  const log = page.locator('.cz-chat');
  expect(await gap(page)).toBeLessThan(2);
  await expect(log).toHaveAttribute('tabindex', '0');
  await page.locator('#before').focus();
  await page.keyboard.press('Tab');
  await expect(log).toBeFocused();
  const look = (): Promise<string> => log.evaluate((element) => getComputedStyle(element).backgroundColor);
  const focused = await look();
  await page.locator('#before').focus();
  expect(await look()).not.toBe(focused);
  // Tall enough for its messages, it is no stop any more; undone, it takes its tabindex off.
  await log.evaluate((element) => {
    element.style.height = '2000px';
  });
  await expect(log).not.toHaveAttribute('tabindex');
  await log.evaluate((element) => {
    element.style.height = '160px';
  });
  await expect(log).toHaveAttribute('tabindex', '0');
  await disposeAll(page);
  await expect(log).not.toHaveAttribute('tabindex');
});

test('chat: focus moved into an earlier message keeps the log there while text streams in', async ({ page }, info) => {
  const messages = Array.from(
    { length: 12 },
    (_, i) =>
      `<div class="cz-message" data-from="${i % 2 ? 'me' : 'them'}">Message ${i + 1}${i === 1 ? ' <a href="#early" id="early">a link</a>' : ''}</div>`,
  ).join('');
  await bed(
    page,
    info,
    `<div class="cz-chat" role="log" aria-label="Conversation" style="height: 160px">${messages}</div>`,
  );
  await wire(page, 'chatLog', '.cz-chat');
  await page.locator('#early').focus();
  const at = await page.locator('.cz-chat').evaluate((log) => log.scrollTop);
  await page.evaluate(async () => {
    for (let i = 0; i < 12; i++) {
      document.querySelector('.cz-chat')?.lastElementChild?.append(document.createTextNode(' and a few more words'));
      await new Promise((resolve) => requestAnimationFrame(resolve));
    }
  });
  await page.locator('.cz-chat').evaluate(async (log) => {
    for (let frame = 0; frame < 3; frame++) await new Promise((resolve) => requestAnimationFrame(resolve));
    return log.scrollTop;
  });
  expect(await page.locator('.cz-chat').evaluate((log) => log.scrollTop)).toBe(at);
  await expect(page.locator('#early')).toBeInViewport();
});

test('stat: a value that rounds to zero counts to zero, never -0, and one that is not a number keeps its words', async ({
  page,
}, info) => {
  await bed(
    page,
    info,
    `<div class="cz-stat" id="small"><span class="cz-stat-label">Change</span><div class="cz-stat-row"><span class="cz-stat-value" data-value="-0.3" data-suffix="%">-0.3%</span></div></div>
    <div class="cz-stat" id="words"><span class="cz-stat-label">Uptime</span><div class="cz-stat-row"><span class="cz-stat-value" data-value="n/a">Not yet</span></div></div>`,
  );
  await wire(page, 'stat', '#small');
  await wire(page, 'stat', '#words');
  await expect(page.locator('#small')).toHaveAttribute('data-shown', '');
  await expect(page.locator('#small .cz-stat-value')).toHaveText('0%');
  await expect(page.locator('#words .cz-stat-value')).toHaveText('Not yet');
});

test('stat: the docs markup holds the real numbers, never a zero waiting for script', () => {
  const html = readFileSync(new URL('../index.html', import.meta.url), 'utf8');
  const values = [...html.matchAll(/<span class="cz-stat-value"[^>]*>([^<]*)</g)].map((match) => match[1]);
  expect(values.length).toBeGreaterThan(0);
  expect(values.filter((text) => /^\D*0(\.0+)?\D*$/.test(text ?? ''))).toEqual([]);
});

test('stat: a screen reader hears the real number while the count waits at zero, then the digits as they count', async ({
  page,
}, info) => {
  const stat = (id: string, lang: string): string =>
    `<div class="cz-stat" id="${id}" lang="${lang}"><span class="cz-stat-label">Revenue</span><div class="cz-stat-row"><span class="cz-stat-value" data-value="48210" data-prefix="$">$48,210</span></div></div>`;
  await bed(page, info, `<div style="height: 1400px"></div>${stat('en', 'en')}${stat('de', 'de')}`);
  await wire(page, 'stat', '#en');
  await wire(page, 'stat', '#de');
  const english = page.locator('#en');
  // Out of view, the count waits at zero, hidden from assistive technology, while the real number stands in.
  await expect(english.locator('.cz-stat-value')).toHaveText('$0');
  await expect(english.locator('.cz-stat-value')).toHaveAttribute('aria-hidden', 'true');
  await expect(english.locator('.cz-sr')).toHaveText('$48,210');
  await english.scrollIntoViewIfNeeded();
  await expect(english.locator('.cz-stat-value')).toHaveText('$48,210');
  await expect(english.locator('.cz-stat-value')).not.toHaveAttribute('aria-hidden');
  await expect(english.locator('.cz-sr')).toHaveCount(0);
  // Written in the page's language: the nearest lang.
  const german = page.locator('#de');
  await german.scrollIntoViewIfNeeded();
  await expect(german.locator('.cz-stat-value')).toHaveText('$48.210');

  await disposeAll(page);
  await expect(german.locator('.cz-stat-value')).toHaveText('$48,210');
  await expect(german).not.toHaveAttribute('data-shown');
});

test('table: a sort reads numbers the way the page writes them, and puts blank cells last', async ({ page }, info) => {
  const row = (value: string): string => `<tr><td>${value || 'none'}</td><td data-num>${value}</td></tr>`;
  await bed(
    page,
    info,
    `<div class="cz-table-scroll"><table class="cz-table" aria-label="Amounts"><thead><tr><th>Name</th><th data-num><button type="button" class="cz-table-sort">Amount</button></th></tr></thead><tbody>${['99,5', '', '1.234,56', '−3,25'].map(row).join('')}</tbody></table></div>`,
    'de',
  );
  await wire(page, 'table', '.cz-table-scroll');
  const sort = page.locator('.cz-table-sort');
  const order = (): Promise<string[]> => page.locator('tbody td:first-child').allTextContents();
  await sort.click();
  expect(await order()).toEqual(['−3,25', '99,5', '1.234,56', 'none']);
  await sort.click();
  expect(await order()).toEqual(['1.234,56', '99,5', '−3,25', 'none']);
});

test('table: the scroll area takes focus while the table scrolls, named after the table, and gives it back', async ({
  page,
  browserName,
}, info) => {
  const cells = Array.from({ length: 12 }, (_, i) => `<td>Column ${i + 1}</td>`).join('');
  await bed(
    page,
    info,
    `<div class="cz-table-scroll" style="width: 240px"><table class="cz-table"><caption>Usage by month</caption><thead><tr>${cells.replaceAll('td>', 'th>')}</tr></thead><tbody><tr>${cells}</tr></tbody></table></div>`,
  );
  await wire(page, 'table', '.cz-table-scroll');
  const area = page.locator('.cz-table-scroll');
  await expect(area).toHaveAttribute('tabindex', '0');
  await expect(area).toHaveAttribute('role', 'region');
  await expect(page.getByRole('region', { name: 'Usage by month' })).toHaveCount(1);
  await page.keyboard.press('Tab');
  await expect(area).toBeFocused();
  // The browser scrolls a focused scroller with the arrow keys; the WebKit build the tests run leaves that to the page.
  if (browserName === 'chromium') {
    await page.keyboard.press('ArrowRight');
    await expect.poll(() => area.evaluate((element) => element.scrollLeft)).toBeGreaterThan(0);
  }

  // Wide enough for the table, it is no stop for the keyboard any more.
  await area.evaluate((element) => {
    element.style.width = '4000px';
  });
  await expect(area).not.toHaveAttribute('tabindex');
  await expect(area).not.toHaveAttribute('role');
  await area.evaluate((element) => {
    element.style.width = '240px';
  });
  await expect(area).toHaveAttribute('tabindex', '0');
  await disposeAll(page);
  await expect(area).not.toHaveAttribute('tabindex');
  await expect(area).not.toHaveAttribute('aria-labelledby');
  await expect(page.locator('caption')).not.toHaveAttribute('id');
});
