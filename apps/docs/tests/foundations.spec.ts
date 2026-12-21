import { expect, type Page, test } from '@playwright/test';
import { build } from 'esbuild';
import { esbuildTargets } from '../../../packages/ui/scripts/targets.ts';
import type * as Announce from '../../../packages/ui/src/lib/announce.ts';
import type * as Dom from '../../../packages/ui/src/lib/dom.ts';
import type * as Enhance from '../../../packages/ui/src/lib/enhance.ts';
import type * as Motion from '../../../packages/ui/src/lib/motion/index.ts';
import type * as Overlays from '../../../packages/ui/src/lib/overlays.ts';
import { openDocs } from './page.ts';

// The kit's foundations called directly, in the cases its parts rarely reach on their own: words said as a dialog
// closes, a modal a framework takes away, two calls over the same markup, script placement undone, a dialog closed
// natively mid-close. The fallbacks for browsers without dialog toggle events, invoker commands or anchor positioning
// run only there, so those tests ask the browser what it has and check what each kind of engine must do.

const bundle = await build({
  stdin: {
    contents: [
      "import * as dom from './dom.ts';",
      "import * as enhance from './enhance.ts';",
      "import * as overlays from './overlays.ts';",
      "import * as announce from './announce.ts';",
      "import * as motion from './motion/index.ts';",
      'Object.assign(window, { czLib: { dom, enhance, overlays, announce, motion } });',
    ].join('\n'),
    resolveDir: new URL('../../../packages/ui/src/lib/', import.meta.url).pathname,
    loader: 'ts',
  },
  bundle: true,
  write: false,
  format: 'iife',
  target: esbuildTargets(),
  logLevel: 'warning',
});
const script = bundle.outputFiles[0]?.text ?? '';

interface Lib {
  readonly dom: typeof Dom;
  readonly enhance: typeof Enhance;
  readonly overlays: typeof Overlays;
  readonly announce: typeof Announce;
  readonly motion: typeof Motion;
}
declare global {
  interface Window {
    czLib: Lib;
    czProbe: Record<string, unknown>;
  }
}

async function open(page: Page): Promise<void> {
  await openDocs(page);
  await page.addScriptTag({ content: script });
  await page.evaluate(() => {
    window.czProbe = {};
  });
}

const probe = <T>(page: Page, key: string): Promise<T> =>
  page.evaluate((name) => window.czProbe[name], key) as Promise<T>;

test("the page's own controls inside a part keep the browser's focus ring", async ({ page }) => {
  await open(page);
  await page.evaluate(() => {
    const box = document.createElement('div');
    box.innerHTML =
      '<button type="button" id="own-start">Start</button>' +
      '<div class="cz-card"><input id="own-input" aria-label="Name"><input type="checkbox" id="own-check" aria-label="Agree"></div>' +
      '<div class="cz-app-shell" style="height: auto"><div tabindex="0" id="own-row">Row</div>' +
      '<select id="own-select" aria-label="Pick"><option>One</option></select></div>';
    document.body.prepend(box);
  });
  // Tab lands on the text field in every engine; focus moved from there by script shows too.
  await page.focus('#own-start');
  await page.keyboard.press('Tab');
  const rings = await page.evaluate(() =>
    ['own-input', 'own-check', 'own-row', 'own-select'].map((id) => {
      const control = document.getElementById(id) as HTMLElement;
      control.focus();
      return `${id} ${control.matches(':focus-visible') ? getComputedStyle(control).outlineStyle : 'not focus-visible'}`;
    }),
  );
  expect(rings.filter((ring) => / (none|not focus-visible)$/.test(ring))).toEqual([]);
});

test('words said as a dialog closes, or leaves the page, are said outside it', async ({ page }) => {
  await open(page);
  const said = (words: string) =>
    page.evaluate((text) => {
      const region = [...document.querySelectorAll('[aria-live="polite"]')].find((one) => one.textContent === text);
      return region
        ? { closedDialog: region.closest('dialog:not([open])') !== null, in: region.parentElement?.localName }
        : null;
    }, words);
  await page.evaluate(() => {
    const dialog = document.createElement('dialog');
    dialog.innerHTML = '<button type="button">Save</button>';
    document.body.append(dialog);
    dialog.showModal();
    window.czLib.overlays.opened(dialog);
    // The usual confirm: say it, then close.
    window.czLib.announce.announce('Saved');
    dialog.close();
    window.czProbe.dialog = dialog;
  });
  await expect.poll(() => said('Saved')).toEqual({ closedDialog: false, in: 'body' });
  await page.evaluate(() => {
    const dialog = window.czProbe.dialog as HTMLDialogElement;
    dialog.showModal();
    window.czLib.announce.announce('Deleted');
    // A framework unmounts it instead of closing it.
    dialog.remove();
  });
  await expect.poll(() => said('Deleted')).toEqual({ closedDialog: false, in: 'body' });
});

test('a dialog that grows open takes Escape before a part that claimed it earlier, with or without toggle events', async ({
  page,
}) => {
  await open(page);
  await page.evaluate(async () => {
    const { claimEscape, onModalChange } = window.czLib.overlays;
    const box = document.createElement('div');
    box.innerHTML =
      '<button type="button" id="grow-trigger">Open</button><div id="grow-flyout">Flyout</div>' +
      '<dialog id="grow-dialog" class="cz-dialog"><button type="button" id="grow-inner">Inside</button></dialog>';
    document.body.prepend(box);
    const dialog = document.getElementById('grow-dialog') as HTMLDialogElement;
    const changes: (string | null)[] = [];
    onModalChange((top) => changes.push(top?.id ?? null));
    let claimed = 0;
    claimEscape(document.getElementById('grow-flyout') as HTMLElement, () => {
      claimed += 1;
    });
    Object.assign(window.czProbe, { changes, claimed: () => claimed });
    await window.czLib.motion.openFrom(dialog, document.getElementById('grow-trigger'));
    (document.getElementById('grow-inner') as HTMLElement).focus();
  });
  expect(await page.evaluate(() => window.czProbe.changes)).toEqual(['grow-dialog']);
  await page.keyboard.press('Escape');
  const state = () =>
    page.evaluate(() => ({
      open: (document.getElementById('grow-dialog') as HTMLDialogElement).open,
      claimed: (window.czProbe.claimed as () => number)(),
      changes: window.czProbe.changes,
    }));
  await expect.poll(state).toEqual({ open: false, claimed: 0, changes: ['grow-dialog', null] });
});

test('a modal shown without notice takes its place under a later claim and over an earlier one', async ({ page }) => {
  await open(page);
  await page.evaluate(() => {
    const { claimEscape } = window.czLib.overlays;
    const box = document.createElement('div');
    box.innerHTML =
      '<div id="plain-before">Before</div><dialog id="plain-dialog"><button type="button" id="plain-inner">In</button>' +
      '<span id="plain-tip">Tip</span></dialog>';
    document.body.prepend(box);
    const dialog = document.getElementById('plain-dialog') as HTMLDialogElement;
    const closed: string[] = [];
    claimEscape(document.getElementById('plain-before') as HTMLElement, () => closed.push('before'));
    // Shown by the page's own code, with no word to the stack; a tip inside claims Escape at once.
    dialog.showModal();
    claimEscape(document.getElementById('plain-tip') as HTMLElement, () => closed.push('tip'));
    (document.getElementById('plain-inner') as HTMLElement).focus();
    window.czProbe.closed = closed;
  });
  const state = () =>
    page.evaluate(() => ({
      open: (document.getElementById('plain-dialog') as HTMLDialogElement).open,
      closed: window.czProbe.closed,
    }));
  await page.keyboard.press('Escape');
  await expect.poll(state).toEqual({ open: true, closed: ['tip'] });
  await page.keyboard.press('Escape');
  await expect.poll(state).toEqual({ open: false, closed: ['tip'] });
});

test('a modal taken out of the page without close() still tells who follows the top modal', async ({ page }) => {
  await open(page);
  await page.evaluate(() => {
    const { onModalChange, opened } = window.czLib.overlays;
    const dialog = document.createElement('dialog');
    dialog.id = 'gone-dialog';
    document.body.append(dialog);
    const changes: (string | null)[] = [];
    onModalChange((top) => changes.push(top?.id ?? null));
    dialog.showModal();
    opened(dialog);
    window.czProbe.changes = changes;
    dialog.remove();
  });
  await expect.poll(() => probe(page, 'changes')).toEqual(['gone-dialog', null]);
});

test('a popover opened over a shown tip takes the first Escape, and the tip the next', async ({ page }) => {
  await open(page);
  await page.evaluate(() => {
    const box = document.createElement('div');
    box.innerHTML =
      '<div id="tip-host"><button type="button" id="tip-item" data-tip="Bold text">B</button></div>' +
      '<div id="tip-popover" popover>Over the tip</div><button type="button" id="tip-elsewhere">Elsewhere</button>';
    document.body.prepend(box);
    const tips = window.czLib.motion.tooltips(document.getElementById('tip-host') as HTMLElement);
    tips.show(document.getElementById('tip-item') as HTMLElement);
    (document.getElementById('tip-popover') as HTMLElement).showPopover();
    (document.getElementById('tip-elsewhere') as HTMLElement).focus();
  });
  const state = () =>
    page.evaluate(() => ({
      popover: (document.getElementById('tip-popover') as HTMLElement).matches(':popover-open'),
      tip: document.querySelector('#tip-host .cz-tip')?.hasAttribute('data-shown') ?? false,
    }));
  expect(await state()).toEqual({ popover: true, tip: true });
  await page.keyboard.press('Escape');
  await expect.poll(state).toEqual({ popover: false, tip: true });
  await page.keyboard.press('Escape');
  await expect.poll(state).toEqual({ popover: false, tip: false });
});

test('a command button inside a form opens its dialog without sending the form, with or without invokers', async ({
  page,
}) => {
  await open(page);
  const invokers = await page.evaluate(() => {
    const { invokers, onCommand } = window.czLib.dom;
    const box = document.createElement('div');
    // A button with no type in a form is a submit button where invoker commands are missing, the case that matters.
    box.innerHTML =
      '<form id="cmd-form"><button id="cmd-button" commandfor="cmd-dialog" command="show-modal">Open</button>' +
      '<button type="button" id="cmd-typed" commandfor="cmd-dialog" command="show-modal">Open too</button></form>' +
      '<dialog id="cmd-dialog">Opened</dialog>';
    document.body.prepend(box);
    const dialog = document.getElementById('cmd-dialog') as HTMLDialogElement;
    const seen = { submits: 0, commands: [] as string[] };
    (document.getElementById('cmd-form') as HTMLFormElement).addEventListener('submit', (event) => {
      event.preventDefault();
      seen.submits += 1;
    });
    onCommand(
      dialog,
      (command) => {
        seen.commands.push(command);
        if (command !== 'show-modal') return false;
        dialog.showModal();
        return true;
      },
      new AbortController().signal,
    );
    window.czProbe.seen = seen;
    return invokers();
  });
  const result = () =>
    page.evaluate(() => {
      const dialog = document.getElementById('cmd-dialog') as HTMLDialogElement;
      const state = { ...(window.czProbe.seen as { submits: number; commands: string[] }), open: dialog.open };
      return state;
    });
  await page.click('#cmd-button');
  if (invokers) {
    // Browsers with invoker commands leave a command button without a type in a form alone: it sends nothing.
    await expect.poll(async () => (await result()).submits).toBe(0);
  } else {
    await expect.poll(result).toEqual({ submits: 0, commands: ['show-modal'], open: true });
  }
  await page.evaluate(() => {
    (document.getElementById('cmd-dialog') as HTMLDialogElement).close();
    (window.czProbe.seen as { commands: string[] }).commands.length = 0;
  });
  await page.click('#cmd-typed');
  await expect.poll(result).toEqual({ submits: 0, commands: ['show-modal'], open: true });
});

test('a dialog closed natively while it shrinks opens again when asked', async ({ page }) => {
  await open(page);
  const result = await page.evaluate(async () => {
    const { openFrom, closeTo } = window.czLib.motion;
    const trigger = document.createElement('button');
    trigger.textContent = 'Open';
    document.body.prepend(trigger);
    const dialog = document.createElement('dialog');
    dialog.className = 'cz-dialog';
    dialog.innerHTML = '<p>Closed by Escape halfway through its own close.</p>';
    document.body.append(dialog);
    await openFrom(dialog, trigger);
    const closing = closeTo(dialog, trigger);
    // Held part of the way through its close, a still frame rather than a wait.
    for (const animation of dialog.getAnimations({ subtree: true })) {
      animation.pause();
      animation.currentTime = 60;
    }
    dialog.close();
    const opening = openFrom(dialog, trigger);
    // A deadline, not a wait: frames until 3 s have passed, which only a close or open that never ends reaches.
    const deadline = async (): Promise<string> => {
      const until = performance.now() + 3000;
      while (performance.now() < until) await new Promise((resolve) => requestAnimationFrame(resolve));
      return 'pending';
    };
    const settled = await Promise.race([Promise.all([closing, opening]).then(() => 'settled'), deadline()]);
    await Promise.allSettled(dialog.getAnimations({ subtree: true }).map((animation) => animation.finished));
    return {
      settled,
      open: dialog.open,
      opacity: getComputedStyle(dialog).opacity,
      backdrop: getComputedStyle(dialog, '::backdrop').opacity,
      left: dialog.getAnimations({ subtree: true }).length,
    };
  });
  expect(result).toEqual({ settled: 'settled', open: true, opacity: '1', backdrop: '1', left: 0 });
});

test('a resize on a content-box element with padding starts from its painted width', async ({ page }) => {
  await open(page);
  const widths = await page.evaluate(() => {
    const chip = document.createElement('span');
    chip.style.cssText = 'display: inline-block; box-sizing: content-box; padding: 0 20px; white-space: nowrap';
    chip.textContent = 'ab';
    document.body.prepend(chip);
    const before = chip.getBoundingClientRect().width;
    void window.czLib.motion.resize(chip, () => {
      chip.textContent = 'abcdefghijkl';
    });
    const animation = chip.getAnimations()[0];
    // Held at its first and last frames in turn, still frames rather than waits.
    animation?.pause();
    if (animation) animation.currentTime = 0;
    const first = chip.getBoundingClientRect().width;
    const end = animation?.effect?.getComputedTiming().endTime;
    if (animation && typeof end === 'number') animation.currentTime = end - 1;
    const last = chip.getBoundingClientRect().width;
    animation?.cancel();
    return { before, first, last, natural: chip.getBoundingClientRect().width };
  });
  expect(Math.abs(widths.first - widths.before)).toBeLessThan(1);
  expect(Math.abs(widths.last - widths.natural)).toBeLessThan(1);
});

test('enhance: two calls over the same markup keep it wired until the last one goes', async ({ page }) => {
  await open(page);
  const log = await page.evaluate(async () => {
    const { enhanceWith } = window.czLib.enhance;
    // A frame on, in a task of its own, the watch has heard what changed.
    const tick = () => new Promise((resolve) => requestAnimationFrame(resolve));
    const log: string[] = [];
    const part = {
      selector: '.twice-part',
      attach: (element: HTMLElement) => {
        log.push(`attach ${element.id}`);
        return () => log.push(`undo ${element.id}`);
      },
    };
    const box = document.createElement('div');
    box.innerHTML = '<div class="twice-part" id="twice-a"></div>';
    document.body.append(box);
    const first = enhanceWith([part], box);
    const second = enhanceWith([part], box);
    first();
    log.push('first undone');
    const later = document.createElement('div');
    later.className = 'twice-part';
    later.id = 'twice-b';
    box.append(later);
    await tick();
    second();
    box.remove();
    return log;
  });
  expect(log).toEqual(['attach twice-a', 'first undone', 'attach twice-b', 'undo twice-b', 'undo twice-a']);
});

test('enhance: a part moved out and then removed, or removed by another part as it wires, is undone at once', async ({
  page,
}) => {
  await open(page);
  await page.evaluate(async () => {
    const { enhanceWith } = window.czLib.enhance;
    // A frame on, in a task of its own, the watch has heard what changed.
    const tick = () => new Promise((resolve) => requestAnimationFrame(resolve));
    const log: string[] = [];
    const logged = (selector: string, also?: () => void) => ({
      selector,
      attach: (element: HTMLElement) => {
        log.push(`attach ${element.id}`);
        also?.();
        return () => log.push(`undo ${element.id}`);
      },
    });
    const box = document.createElement('div');
    box.innerHTML = '<div class="away-part" id="away-a"></div><div class="away-part" id="away-c"></div>';
    document.body.append(box);
    // The second behaviour takes a wired part out of the page as it attaches.
    const remover = logged('.away-remover', () => document.getElementById('away-c')?.remove());
    enhanceWith([logged('.away-part'), remover], box);
    window.czProbe.log = log;
    // Moved out of the root but kept in the page, then removed from the page.
    const a = document.getElementById('away-a') as HTMLElement;
    document.body.append(a);
    await tick();
    a.remove();
    const d = document.createElement('div');
    d.className = 'away-remover';
    d.id = 'away-d';
    box.append(d);
  });
  await expect
    .poll(() => probe<string[]>(page, 'log'))
    .toEqual(['attach away-a', 'attach away-c', 'undo away-a', 'attach away-d', 'undo away-c']);
});

test('script placement is undone by unplace() and by the disposer of follow(), where it ran', async ({ page }) => {
  await open(page);
  const result = await page.evaluate(() => {
    const { anchors, follow, placeBelow, placeBeside, unplace } = window.czLib.dom;
    const trigger = document.createElement('button');
    trigger.textContent = 'Anchor';
    document.body.prepend(trigger);
    const floating = document.createElement('div');
    floating.textContent = 'Floating';
    floating.style.cssText = 'position: absolute; top: 3px; margin-top: 2px';
    document.body.append(floating);
    const read = () =>
      ['position', 'top', 'left', 'margin-top', 'margin-right', 'margin-bottom', 'margin-left']
        .map((property) => `${property}:${floating.style.getPropertyValue(property)}`)
        .join(' ');
    const before = read();
    const side = placeBelow(trigger, floating);
    const below = read();
    unplace(floating);
    const afterBelow = read();
    placeBeside(trigger, floating);
    const beside = read();
    unplace(floating);
    const afterBeside = read();
    const unfollow = follow(trigger, floating);
    const followed = read();
    unfollow();
    const afterFollow = read();
    // An element that had no style attribute is left without one.
    const bare = document.createElement('div');
    document.body.append(bare);
    placeBelow(trigger, bare);
    unplace(bare);
    return {
      anchors: anchors(),
      side,
      before,
      placed: [below, beside, followed].map((one) => one !== before),
      after: [afterBelow, afterBeside, afterFollow].every((one) => one === before),
      bare: bare.hasAttribute('style'),
    };
  });
  // Where CSS anchor positioning works, script placement writes nothing and has nothing to undo.
  expect(result).toEqual({
    anchors: result.anchors,
    side: result.anchors ? null : result.side,
    before: result.before,
    placed: result.anchors ? [false, false, false] : [true, true, true],
    after: true,
    bare: false,
  });
  if (!result.anchors) expect(['below', 'above']).toContain(result.side);
});

test('a placed popover that fades out keeps its place until it has faded', async ({ page }) => {
  await open(page);
  const result = await page.evaluate(async () => {
    const { anchors, follow } = window.czLib.dom;
    const trigger = document.createElement('button');
    trigger.textContent = 'Anchor';
    document.body.prepend(trigger);
    const pop = document.createElement('div');
    pop.popover = 'manual';
    pop.textContent = 'Fades';
    pop.style.transition = 'opacity 300ms, display 300ms allow-discrete, overlay 300ms allow-discrete';
    document.body.append(pop);
    pop.showPopover();
    const unfollow = follow(trigger, pop);
    const placed = pop.style.top;
    pop.style.opacity = '0';
    pop.hidePopover();
    unfollow();
    const fading = pop.getAnimations().length > 0;
    const during = pop.style.top;
    await Promise.allSettled(pop.getAnimations().map((animation) => animation.finished));
    await new Promise((resolve) => requestAnimationFrame(resolve));
    return { anchors: anchors(), placed, fading, during, after: pop.style.top };
  });
  if (result.anchors) expect(result).toMatchObject({ placed: '', during: '', after: '' });
  else {
    expect(result.placed).not.toBe('');
    // Placed until it has faded, then back where the page put it.
    expect(result.during).toBe(result.fading ? result.placed : '');
    expect(result.after).toBe('');
  }
});

test('a plate lands on its item under CSS zoom on an ancestor', async ({ page }) => {
  await open(page);
  await page.evaluate(() => {
    const style = document.createElement('style');
    style.textContent = '.zoom-it { display: block; height: 30px; margin: 4px 0 }';
    document.head.append(style);
    const box = document.createElement('div');
    box.style.zoom = '1.5';
    box.innerHTML =
      '<div id="zoom-host" style="width: 200px"><button class="zoom-it">One</button>' +
      '<button class="zoom-it" aria-selected="true">Two</button></div>';
    document.body.prepend(box);
    const host = document.getElementById('zoom-host') as HTMLElement;
    window.czLib.motion.glide(host, {
      items: '.zoom-it',
      selected: () => host.querySelector('[aria-selected="true"]'),
    });
  });
  const offset = () =>
    page.evaluate(() => {
      const plate = document.querySelector('#zoom-host .cz-glide')?.getBoundingClientRect();
      const item = document.querySelector('#zoom-host [aria-selected="true"]')?.getBoundingClientRect();
      if (!plate || !item) return null;
      return [plate.left - item.left, plate.top - item.top, plate.width - item.width, plate.height - item.height].map(
        (value) => Math.round(Math.abs(value)),
      );
    });
  await expect.poll(offset).toEqual([0, 0, 0, 0]);
});

test('tooltips and the plate leave host attributes the page set, and a destroyed tooltip shows nothing', async ({
  page,
}) => {
  await open(page);
  const result = await page.evaluate(() => {
    const { glide, tooltips } = window.czLib.motion;
    const box = document.createElement('div');
    box.innerHTML =
      '<div id="own-tip-host" data-cz-tip-host="page"><button type="button" id="own-one" data-tip="Bold text">B</button>' +
      '<button type="button" id="own-two" data-tip="Italic">I</button></div>' +
      '<div id="own-glide-host" data-glide="mine" data-cz-touch="page"><button class="own-item">A</button></div>';
    document.body.prepend(box);
    const tipHost = document.getElementById('own-tip-host') as HTMLElement;
    const tips = tooltips(tipHost);
    tips.show(document.getElementById('own-one') as HTMLElement);
    tips.destroy();
    const two = document.getElementById('own-two') as HTMLElement;
    tips.show(two);
    const glideHost = document.getElementById('own-glide-host') as HTMLElement;
    const plate = glide(glideHost, { items: '.own-item', selected: () => glideHost.querySelector('.own-item') });
    plate.destroy();
    return {
      tipHost: tipHost.getAttribute('data-cz-tip-host'),
      tipLeft: tipHost.querySelector('.cz-tip') !== null,
      describedAfterDestroy: two.getAttribute('aria-describedby'),
      glide: glideHost.getAttribute('data-glide'),
      glideHost: glideHost.hasAttribute('data-cz-glide-host'),
      touch: glideHost.getAttribute('data-cz-touch'),
    };
  });
  expect(result).toEqual({
    tipHost: 'page',
    tipLeft: false,
    describedAfterDestroy: null,
    glide: 'mine',
    glideHost: false,
    touch: 'page',
  });
});

test('anchor() ties a popup to the name a stylesheet gave its anchor', async ({ page }) => {
  await open(page);
  const result = await page.evaluate(() => {
    const style = document.createElement('style');
    style.textContent = '#sheet-anchor { anchor-name: --page-own; }';
    document.head.append(style);
    const target = document.createElement('button');
    target.id = 'sheet-anchor';
    document.body.prepend(target);
    const floating = document.createElement('div');
    document.body.append(floating);
    const { anchor, anchors } = window.czLib.dom;
    const untie = anchor(target, floating);
    const tied = {
      anchors: anchors(),
      inline: target.style.getPropertyValue('anchor-name'),
      popup: floating.style.getPropertyValue('position-anchor'),
    };
    untie();
    return { ...tied, untied: floating.style.getPropertyValue('position-anchor') };
  });
  // Where script places popups, as at the browser floor, nothing is tied: Chrome 125 crashes on a tied popup leaving.
  expect(result).toEqual({
    anchors: result.anchors,
    inline: '',
    popup: result.anchors ? '--page-own' : '',
    untied: '',
  });
});

test('reveal() keeps the margin clear at the inline start, right to left too', async ({ page }) => {
  await open(page);
  const gaps = await page.evaluate(() =>
    (['ltr', 'rtl'] as const).map((dir) => {
      const box = document.createElement('div');
      box.dir = dir;
      box.style.cssText = 'width: 300px; overflow: auto; white-space: nowrap';
      box.innerHTML = Array.from(
        { length: 10 },
        (_, i) => `<span style="display: inline-block; width: 100px" id="cell-${dir}-${i}">${i}</span>`,
      ).join('');
      document.body.prepend(box);
      // Scrolled to the far end, so cell 6 sits just past the start edge.
      box.scrollLeft = dir === 'rtl' ? -700 : 700;
      const cell = document.getElementById(`cell-${dir}-6`) as HTMLElement;
      window.czLib.dom.reveal(cell, box, { start: 50 });
      const view = box.getBoundingClientRect();
      const at = cell.getBoundingClientRect();
      box.remove();
      return Math.round(dir === 'rtl' ? view.right - at.right : at.left - view.left);
    }),
  );
  expect(gaps).toEqual([50, 50]);
});

test('the clipboard fallback copies inside a modal, gives focus back, and says when the copy failed', async ({
  page,
}) => {
  await open(page);
  await page.evaluate(() => {
    const dialog = document.createElement('dialog');
    dialog.innerHTML =
      '<button type="button" id="copy-in">Copy</button><button type="button" id="copy-fail">Copy, failing</button>';
    document.body.append(dialog);
    dialog.showModal();
    // A page served over plain http has no clipboard API.
    Object.defineProperty(navigator, 'clipboard', { configurable: true, get: () => undefined });
    const seen: string[] = [];
    document.addEventListener(
      'copy',
      (event) => {
        const target = event.target;
        seen.push(
          target instanceof HTMLTextAreaElement
            ? target.value.slice(target.selectionStart, target.selectionEnd)
            : `(${String((target as Node | null)?.nodeName)})`,
        );
      },
      true,
    );
    const results: boolean[] = [];
    // Whether focus came back to where it was when the copy began (a click does not focus a button in Safari).
    const focusBack: boolean[] = [];
    Object.assign(window.czProbe, { seen, results, focusBack });
    const copy = async (value: string): Promise<void> => {
      const before = document.activeElement;
      results.push(await window.czLib.dom.toClipboard(value));
      focusBack.push(document.activeElement === before);
    };
    (document.getElementById('copy-in') as HTMLElement).addEventListener('click', () => void copy('secret value'));
    (document.getElementById('copy-fail') as HTMLElement).addEventListener('click', () => {
      const real = document.execCommand;
      document.execCommand = () => false;
      void copy('other').finally(() => {
        document.execCommand = real;
      });
    });
  });
  await page.click('#copy-in');
  await expect.poll(() => probe(page, 'results')).toEqual([true]);
  expect(await probe(page, 'seen')).toEqual(['secret value']);
  await page.click('#copy-fail');
  await expect.poll(() => probe(page, 'results')).toEqual([true, false]);
  expect(await probe(page, 'focusBack')).toEqual([true, true]);
  expect(await page.evaluate(() => document.querySelectorAll('textarea.cz-sr').length)).toBe(0);
});

test('with reduced motion a busy mark stops turning and fades, and the loops slow down', async ({ page }) => {
  await open(page);
  await page.emulateMedia({ reducedMotion: 'reduce' });
  const result = await page.evaluate(() => {
    const button = document.createElement('button');
    button.className = 'cz-button';
    button.dataset.state = 'busy';
    button.innerHTML = '<span class="cz-button-label">Saving</span>';
    document.body.prepend(button);
    const root = getComputedStyle(document.documentElement);
    const turn = document
      .getAnimations()
      .find((animation) => animation instanceof CSSAnimation && animation.animationName === 'cz-spin');
    return {
      mark: getComputedStyle(button, '::before').animationName,
      turns: turn !== undefined,
      loops: ['--cz-spin', '--cz-loop', '--cz-breathe'].map((name) => root.getPropertyValue(name).trim()),
    };
  });
  expect(result).toEqual({ mark: 'cz-button-wait, cz-fade-in', turns: false, loops: ['1.6s', '2.8s', '4.8s'] });
});
