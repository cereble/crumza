import assert from 'node:assert/strict';
import { describe, test } from 'node:test';
import { edgePlate } from '../src/lib/motion/plate.ts';

// The selection plate the canvas, the spreadsheet and the find bar share. Off the browser every spring lands at once,
// so these pin what the plate writes and when, not how it moves.

/** A stand-in element that counts how many times its inline style is written. */
function fakeElement(): { element: HTMLElement; style: Record<string, string>; writes: () => number } {
  const style: Record<string, string> = {};
  let count = 0;
  const proxy = new Proxy(style, {
    set(target, key, value) {
      count += 1;
      target[key as string] = value as string;
      return true;
    },
  });
  return { element: { style: proxy } as unknown as HTMLElement, style, writes: () => count };
}

const tick = (): Promise<void> => new Promise((resolve) => queueMicrotask(resolve));

describe('the edge plate', () => {
  test('lands on a box as one translate and one size, painted once for its four edges', async () => {
    const { element, style, writes } = fakeElement();
    const plate = edgePlate(element);
    plate.move({ l: 10, t: 20, r: 110, b: 70 }, { instant: true });
    assert.equal(writes(), 0, 'the paint waits for the four edges');
    await tick();
    assert.deepEqual(style, { translate: '10px 20px', width: '100px', height: '50px' });
    assert.equal(writes(), 3);
    assert.deepEqual(plate.target, { l: 10, t: 20, r: 110, b: 70 });
  });

  test('never draws a box inside out', async () => {
    const { element, style } = fakeElement();
    edgePlate(element).move({ l: 50, t: 50, r: 40, b: 30 }, { instant: true });
    await tick();
    assert.equal(style.width, '0px');
    assert.equal(style.height, '0px');
  });

  test('writes nothing once stopped, even a paint already queued', async () => {
    const { element, writes } = fakeElement();
    const plate = edgePlate(element);
    plate.move({ l: 1, t: 2, r: 3, b: 4 }, { instant: true });
    plate.stop();
    await tick();
    assert.equal(writes(), 0);
  });
});
