import { expect, type Page, test } from '@playwright/test';
import { build } from 'esbuild';
import { esbuildTargets } from '../../../packages/ui/scripts/targets.ts';
import { openDocs } from './page.ts';

// The motion helpers called directly, in the moments a component rarely reaches on its own: a dialog opened again
// while it closes, a trigger with no box, a tip whose item left the page, a resize cut short by another. Each is
// driven on the docs page, for its styles, with the helpers handed to the page as one script.

const bundle = await build({
  stdin: {
    contents: [
      "import { closeTo, collapse, expand, openFrom, resize, tooltips } from './index.ts';",
      'Object.assign(window, { czMotion: { closeTo, collapse, expand, openFrom, resize, tooltips } });',
    ].join('\n'),
    resolveDir: new URL('../../../packages/ui/src/lib/motion/', import.meta.url).pathname,
    loader: 'ts',
  },
  bundle: true,
  write: false,
  format: 'iife',
  target: esbuildTargets(),
  logLevel: 'warning',
});
const script = bundle.outputFiles[0]?.text ?? '';

// What the page-side code below is typed against.
interface Tips {
  show(item: HTMLElement): void;
  hide(): void;
}
interface Motion {
  openFrom(dialog: HTMLDialogElement, trigger?: Element | null): Promise<void>;
  closeTo(dialog: HTMLDialogElement, trigger?: Element | null, returnValue?: string): Promise<void>;
  expand(element: HTMLElement): Promise<void>;
  collapse(element: HTMLElement): Promise<void>;
  resize(element: HTMLElement, change: () => void): Promise<void>;
  tooltips(host: HTMLElement): Tips;
}
declare global {
  interface Window {
    czMotion: Motion;
  }
}

async function open(page: Page): Promise<void> {
  await openDocs(page);
  await page.addScriptTag({ content: script });
}

test('a dialog opened again while it closes stays open and grows back', async ({ page }) => {
  await open(page);
  const result = await page.evaluate(async () => {
    const { openFrom, closeTo } = window.czMotion;
    const trigger = document.createElement('button');
    trigger.textContent = 'Open';
    document.body.prepend(trigger);
    const dialog = document.createElement('dialog');
    dialog.className = 'cz-dialog';
    dialog.innerHTML = '<p>A dialog that is asked to close, and then to stay.</p>';
    document.body.append(dialog);
    let closes = 0;
    dialog.addEventListener('close', () => {
      closes += 1;
    });
    await openFrom(dialog, trigger);
    const closing = closeTo(dialog, trigger, 'dismissed');
    // Held part of the way through its close, so the reopening always meets a dialog in flight, on any machine.
    for (const animation of dialog.getAnimations({ subtree: true })) {
      animation.pause();
      animation.currentTime = 70;
    }
    const midway = getComputedStyle(dialog).transform;
    const reopening = openFrom(dialog, trigger);
    const grows = dialog
      .getAnimations()
      .flatMap((animation) => (animation.effect instanceof KeyframeEffect ? animation.effect.getKeyframes() : []))
      .find((keyframe) => 'transform' in keyframe && keyframe.computedOffset === 0)?.transform;
    await Promise.all([closing, reopening]);
    await Promise.allSettled(dialog.getAnimations({ subtree: true }).map((animation) => animation.finished));
    const style = getComputedStyle(dialog);
    return {
      open: dialog.open,
      closes,
      returned: dialog.returnValue,
      // It grows back from the frame it had reached, not from the trigger again.
      fromWhereItWas: midway !== 'none' && grows === midway,
      opacity: style.opacity,
      transform: style.transform,
      left: dialog.getAnimations({ subtree: true }).length,
    };
  });
  expect(result).toEqual({
    open: true,
    closes: 0,
    returned: '',
    fromWhereItWas: true,
    opacity: '1',
    transform: 'none',
    left: 0,
  });
});

test('a dialog whose trigger has no box grows from its own centre and shrinks back to it', async ({ page }) => {
  await open(page);
  const frames = await page.evaluate(async () => {
    const { openFrom, closeTo } = window.czMotion;
    const trigger = document.createElement('button');
    trigger.textContent = 'Hidden';
    trigger.hidden = true;
    document.body.prepend(trigger);
    const dialog = document.createElement('dialog');
    dialog.className = 'cz-dialog';
    dialog.innerHTML = '<p>Opened by a menu row that is gone by now.</p>';
    document.body.append(dialog);
    const transforms = (): string[] =>
      dialog
        .getAnimations()
        .flatMap((animation) => (animation.effect instanceof KeyframeEffect ? animation.effect.getKeyframes() : []))
        .filter((keyframe) => 'transform' in keyframe)
        .map((keyframe) => String(keyframe.transform));
    const opening = openFrom(dialog, trigger);
    const opened = transforms();
    await opening;
    // Its trigger leaves the page altogether while the dialog is open, as a menu's row does.
    trigger.remove();
    const closing = closeTo(dialog, trigger);
    const closed = transforms();
    await closing;
    return { opened, closed, open: dialog.open };
  });
  expect(frames.opened).toEqual(['scale(0.9)', 'none']);
  expect(frames.closed.at(-1)).toBe('scale(0.9)');
  expect(frames.open).toBe(false);
});

test('a tip shows above a modal dialog, never repeats a name and skips an item that left; Escape hides it alone', async ({
  page,
}) => {
  await open(page);
  const result = await page.evaluate(async () => {
    const dialog = document.createElement('dialog');
    dialog.className = 'cz-dialog';
    dialog.innerHTML = `<div class="host">
      <button type="button" aria-label="Search" data-tip="Search">S</button>
      <button type="button" data-tip="Copy the link">C</button>
      <button type="button" data-tip="Gone">G</button>
    </div>`;
    document.body.append(dialog);
    dialog.showModal();
    const host = dialog.querySelector('.host') as HTMLElement;
    const button = (tipText: string): HTMLElement => host.querySelector(`[data-tip="${tipText}"]`) as HTMLElement;
    const [named, other, gone] = [button('Search'), button('Copy the link'), button('Gone')];
    const tips = window.czMotion.tooltips(host);
    const tip = host.querySelector('.cz-tip') as HTMLElement;
    const showing = (): boolean => 'shown' in tip.dataset;

    tips.show(named);
    const inTopLayer = tip.matches(':popover-open');
    // The tip says what the button is already called, so describing the button with it would read the name twice.
    const echoed = named.getAttribute('aria-describedby');
    tips.show(other);
    const described = other.getAttribute('aria-describedby') === tip.id;

    tips.hide();
    await Promise.allSettled(tip.getAnimations().map((animation) => animation.finished));
    await new Promise((resolve) => requestAnimationFrame(resolve));
    const leftTopLayer = !tip.matches(':popover-open');

    gone.remove();
    tips.show(gone);
    const shownForDetached = showing() || tip.matches(':popover-open');

    other.focus();
    tips.show(other);
    return { inTopLayer, echoed, described, leftTopLayer, shownForDetached, shown: showing() };
  });
  expect(result).toEqual({
    inTopLayer: true,
    echoed: null,
    described: true,
    leftTopLayer: true,
    shownForDetached: false,
    shown: true,
  });
  // The first Escape is used up hiding the tip, so the dialog around it stays; the next one is the dialog's.
  const state = () =>
    page.evaluate(() => ({
      tip: document.querySelector('.host > .cz-tip[data-shown]') !== null,
      dialog: document.querySelector('dialog[open] > .host') !== null,
    }));
  await page.keyboard.press('Escape');
  expect(await state()).toEqual({ tip: false, dialog: true });
  await page.keyboard.press('Escape');
  await expect.poll(async () => (await state()).dialog).toBe(false);
});

test('a second resize takes over from the first and lands on the new width', async ({ page }) => {
  await open(page);
  const result = await page.evaluate(async () => {
    const element = document.createElement('span');
    element.style.cssText = 'display: inline-block; white-space: nowrap; font: 16px sans-serif';
    element.textContent = 'ab';
    document.body.prepend(element);
    // The computed width, as resize() animates it, so a fraction of a pixel is not rounded away.
    const width = (): number => Number.parseFloat(getComputedStyle(element).width);
    const first = width();
    void window.czMotion.resize(element, () => {
      element.textContent = 'abcdefgh';
    });
    // Held part of the way, so the second resize always meets the first in flight.
    for (const animation of element.getAnimations()) {
      animation.pause();
      animation.currentTime = 60;
    }
    const painted = width();
    void window.czMotion.resize(element, () => {
      element.textContent = 'abcdefghijklmnopqrstuvwxyz';
    });
    const running = element.getAnimations();
    const widths =
      running[0]?.effect instanceof KeyframeEffect ? running[0].effect.getKeyframes().map((k) => String(k.width)) : [];
    for (const animation of running) animation.cancel();
    return {
      first,
      painted,
      animations: running.length,
      from: widths[0],
      to: widths.at(-1),
      natural: width(),
    };
  });
  expect(result.animations).toBe(1);
  // It starts at the width painted mid-flight, wider than at the start and narrower than where the first was going.
  expect(result.painted).toBeGreaterThan(result.first);
  expect(result.from).toBe(`${result.painted}px`);
  expect(result.to).toBe(`${result.natural}px`);
});

test('expanding a panel that is collapsing starts from the height it had reached', async ({ page }) => {
  await open(page);
  const result = await page.evaluate(async () => {
    const panel = document.createElement('div');
    panel.style.cssText = 'height: 200px; padding: 10px 0';
    panel.textContent = 'A panel';
    document.body.prepend(panel);
    void window.czMotion.collapse(panel);
    // Held at a set point of its collapse, a still frame rather than a wait.
    for (const animation of panel.getAnimations()) {
      animation.pause();
      animation.currentTime = 90;
    }
    const reached = Number.parseFloat(getComputedStyle(panel).height);
    // A paused animation is not running, and expand takes over only from motion in flight.
    for (const animation of panel.getAnimations()) animation.play();
    const expanding = window.czMotion.expand(panel);
    const start = panel
      .getAnimations()
      .flatMap((animation) => (animation.effect instanceof KeyframeEffect ? animation.effect.getKeyframes() : []))
      .find((keyframe) => 'height' in keyframe)?.height;
    await expanding;
    return { reached, start: Number.parseFloat(String(start)), end: getComputedStyle(panel).height };
  });
  expect(result.reached).toBeGreaterThan(20);
  expect(result.reached).toBeLessThan(200);
  expect(Math.abs(result.start - result.reached)).toBeLessThan(1);
  expect(result.end).toBe('200px');
});
